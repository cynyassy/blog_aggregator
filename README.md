# Gator Blog Aggregator

A command-line tool (`gator`) that fetches and aggregates blog posts from multiple RSS/Atom feeds.

## Requirements

- Go 1.21+ (or whatever version you used)
- Git (optional, for cloning)
- Internet access (for fetching feeds)

## Installation

Clone the repository:

```bash
git clone https://github.com/<your-username>/blog_aggregator.git
cd blog_aggregator

go build -o gator ./cmd/gator

## Configuration

Gator uses a config file to store your feeds and settings.

By default, it looks for:

- `~/.gatorconfig.json`  (or whatever path yours uses)

Example config:

```json
{
  "feeds": [
    "https://example.com/rss",
    "https://another.com/feed.xml"
  ],
  "items_per_feed": 10
}
## Usage

Run the CLI from the project directory (after building):

```bash
./gator <command> [args]

Available commands:

login <name>
Set the current user. Creates the user if it doesn’t exist.

register <name> <feed-url>
Register a new feed under the given name.

reset
Reset the local database/config (dangerous: clears data).

users
List all users and show which user is currently logged in.

agg
Aggregate and fetch the latest posts from all feeds.

addfeed <name> <url>
Add a new feed to the system (must be logged in).

feeds
List all available feeds.

follow <feed-url>
Follow a feed as the current logged-in user.

following
List the feeds the current user is following.

unfollow <feed-url>
Unfollow a feed as the current user.

browse
Browse the latest posts for the current user’s followed feeds.
---

