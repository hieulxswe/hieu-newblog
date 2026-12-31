---
title: "iOS Build Optimizer: auditing Xcode builds without breaking the project"
period: "2025 to 2026"
order: 90
role: "Author"
stack: ["Bash", "Python", "xcodebuild", "SVG"]
description: "A command-line tool that finds what slows an Xcode build, measures it, and cleans caches with safeguards against deleting source. This write-up covers the design decisions, the tests and the known limits."
links:
  - { label: Source code, href: "https://github.com/hieulxswe/ios-build-optimizer" }
---

iOS Build Optimizer is a local command-line tool for macOS. You point it at an Xcode project, and it reports what is likely to slow the build, generates build settings to try, times real builds, and clears caches. It is about 7,000 lines of Bash with small embedded Python programs, released under the MIT License.

## Problem

Slow Xcode builds rarely have one cause. The usual suspects sit in different places:

- build settings, such as compiling every architecture in Debug
- Run Script phases that run on every build because they declare no inputs or outputs
- stale or corrupt DerivedData
- very large Swift files and expensive type checking

Each can be checked by hand, but the checks are tedious, and the common fix is to delete DerivedData and hope. That costs a full rebuild and often doesn't address the cause.

## Goals and non-goals

I set three goals:

1. **Safe on a shipping app.** Running the tool must never cost anyone source code.
2. **Measure before and after.** A suggestion only matters if the next build is faster.
3. **No setup.** It should run on a stock Mac, with no service, account or telemetry.

It is not a replacement for Xcode, and it does not rewrite the project. It never edits `project.pbxproj`: generated settings go into separate `.xcconfig` files that you attach yourself.

## Design

```text
src/main.sh        menu and CLI entry point
  algorithms/      one file per audit or action
  utils/           path guard, logging, charts, HTML reports
  results/         one folder of reports per session
```

Every feature works both from the interactive menu and as a subcommand, so the same code runs on a laptop and in CI. In CI mode the tool writes `ci_summary.json` and can fail the job when the health score drops below a threshold or when a Run Script phase is at risk.

The target shell is Bash 3.2, the version that ships with macOS. That rules out associative arrays and other newer features, but it means nothing has to be installed first.

## Deleting files safely

A cleanup tool is mostly a tool for running `rm -rf`, so this is where most of the care went. Three layers sit between a scan and a delete.

**Dry run is the default.** Live deletion needs an explicit switch and a confirmation. Without a terminal attached, the cleanup commands only report.

**Candidates are tiered by what a mistake would cost.**

| Tier | Examples | Deleted by the tool? |
| --- | --- | --- |
| Safe | `.DS_Store`, `xcuserdata` | After confirmation |
| Rebuild | DerivedData, `.build` | After confirmation, costs a rebuild |
| Review | Large or untracked files | Never |

**Individual deletes go through one guard.** `is_safe_delete_path` denies by default. It refuses system folders and the home folder itself, then refuses anything that looks like source, and only then allows a short list of known junk and cache locations:

```bash
case "$base" in
    *.swift|*.m|*.h|*.mm|*.c|*.cpp|*.hpp|*.metal)
        return 1
        ;;
    Podfile|Podfile.lock|Package.swift|Package.resolved|project.pbxproj|Info.plist)
        return 1
        ;;
esac
```

The order matters. Because source files are refused before any location is allowed, a Swift file inside a folder called `build` is refused when it is passed to the guard on its own.

## Finding scripts that defeat incremental builds

Xcode can skip a Run Script phase only when it knows what the script reads and writes. A phase with no declared inputs and outputs, or one marked to run every time, runs on every build.

The auditor reads `project.pbxproj` directly instead of asking `xcodebuild`, so it needs no scheme and no build. For each `PBXShellScriptBuildPhase` it counts declared inputs and outputs, checks the `alwaysOutOfDate` flag, and labels the risk. SwiftLint and SwiftFormat phases without inputs get their own label, because they are common and easy to fix.

I used regular expressions inside an embedded Python script for this rather than a full project-file parser. It keeps the tool free of dependencies. If Python isn't available, it falls back to counting phases with `grep`.

## Measuring builds

`profile` runs a real `xcodebuild` with `-showBuildTimingSummary`. While the build runs, a background loop samples CPU use, load average and SourceKit memory every three seconds. Each run is appended to a CSV file per project, and the comparison looks at the last two successful builds only, since a failed build finishes early and would look like an improvement.

## Testing

The repository includes a small fixture app and a smoke test that runs without a live delete. It checks that:

- the path guard refuses a system file and a Swift file, and accepts a `.DS_Store`
- ten commands exit successfully against the fixture
- the expected reports exist
- the fixture's sources are still there afterwards

On the current version all 23 checks pass.

## Limits

- **No published benchmark.** The tool records before and after times, but I haven't yet published results from a real project, so I make no claim about a typical speed-up.
- **The guard has gaps.** It checks the path it is given, not what is inside, so approving a `build` folder approves everything in it. The option that wipes all DerivedData asks for confirmation but skips the guard, and cleanups done by `pod` and `simctl` are outside it too.
- **One preview is inaccurate.** The cache cleaner runs the guard before its preview, but the junk-file cleaner previews first, so it can list a path that a live run would refuse.
- **The project-file parser is approximate.** It counts only quoted paths. An unquoted input path, which the format allows, is missed and the phase is reported as at risk.
- **Symbolic links are not resolved.** The guard compares logical paths. Resolving them with `pwd -P` would be stricter.
- **The guard needs more tests.** Three cases are too few for the most dangerous function in the project.

## What I would do next

I would first send every delete through the guard, make it look for source files inside a folder before approving it, and test each allowed and refused location. After that, I would publish timings from an open source app, with the machine, Xcode version and number of runs, so that anyone can repeat them.
