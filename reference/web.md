# web · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs web



```text
Usage: bangs web <command>
Download files from public web URLs.
Commands:
  download    Save one public HTTP or HTTPS file to an authorized user destination. For reading a webpage, pass its URL to web search instead of downloading and reading raw HTML. Use an actual file URL, not a search-result page. This tool does not clone Git repositories or bypass authentication. The final file is published only after the transfer is validated.
```



## bangs web download



```text
Usage: bangs web download URL [--destination-directory DESTINATION-DIRECTORY] [--file-name FILE-NAME] [--output-path OUTPUT-PATH] [--overwrite] [--max-bytes N] [--expected-sha256 EXPECTED-SHA256] [--json JSON]
Save one public HTTP or HTTPS file to an authorized user destination. For reading a webpage, pass its URL to web search instead of downloading and reading raw HTML. Use an actual file URL, not a search-result page. This tool does not clone Git repositories or bypass authentication. The final file is published only after the transfer is validated.
Arguments:
  URL  Absolute HTTP or HTTPS URL of the actual file. Do not pass a search-result or ordinary HTML page.
Options:
  --url URL  Absolute HTTP or HTTPS URL of the actual file. Do not pass a search-result or ordinary HTML page.
  --destination-directory DESTINATION-DIRECTORY  Optional absolute destination directory inside the active filesystem root. Defaults to that root.
  --file-name FILE-NAME  Optional output file name without directory components. Otherwise inferred from Content-Disposition or the final URL.
  -o, --dest, --output, --output-path OUTPUT-PATH  Optional absolute output path inside the active filesystem root, used by the conventional CLI form '-o PATH'. Do not combine with destination_directory or file_name.
  --overwrite  Replace an existing destination file when true. Defaults to false; otherwise a unique numbered name is allocated.
  --max-bytes N  Maximum accepted download size in bytes. Defaults to 1 GiB and cannot exceed the Runtime safety limit.
  --sha256, --expected-sha256 EXPECTED-SHA256  Optional expected lowercase or uppercase SHA-256 digest. A mismatch prevents final publication.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
