# mtm6302-final-cava0143
Repository for the Final Project of JS Course

# Movie Night Generator

A responsive, cinema-inspired web application designed to help users quickly decide what to watch by recommending random movies based on their preferred genre, complete with local browsing and watched-history tracking.

## Project Roles
* **Developer:** Gabriela Simoes (`@gabicsimoes`)
* **Client:** Sam Tyrie
* **Course:** 26F_MTM6302_010 Web Development with JavaScript
* **Site URL:** `https://f2026-mtm6302-010.github.io/mtm6302-final-cava0143/` 

## Project Overview
Movie Night Generator helps people who struggle to decide what to watch. Users pick a genre and get a random movie recommendation with its title, poster and description, or browse the full collection and open any movie for more details. The app uses a local collection of 24 movies, with no account or API required, and remembers the user's choices with Local Storage.

This repository currently contains the planning documents for Milestone 2. The working application will be added in later milestones.

## Documentation (`docs/`)
* [Client Project Brief (Milestone 1)](./docs/mtm6302-milestone-1-tyri0004.pdf)
* [Application Plan and Architecture (Milestone 2)](./docs/mtm6302-milestone-2-cava0143.pdf)
* [Low-Fidelity Wireframes - Desktop](wireframes/lo-fi_desktop-overview.png)
* [Low-Fidelity Wireframes - Phone (Button Disabled)](wireframes/lo-fi_phone_btn-disabled.png)
* [Low-Fidelity Wireframes - Phone (Button Abled)](wireframes/lo-fi_phone_btn-able.png)

### Interface States (`docs/interface_states/`)
All of the states were tested through 'Inspect' by removing the hidden attibutes to show how they will look, since there's no JS coded yet. These states cannot appear together on the normal page, so they were simulated by editing the HTML attributes (such as `hidden`, `disabled` and `aria-pressed`) in the browser's Inspect tool. No JavaScript is coded yet, so the page does not switch between them on its own.
* [State 1 - Initial](docs/interface_states/state_1-initial.png)
* [State 2 - Genre Selected](docs/interface_states/state_2-genre-selected.png)
* [State 3 - Movie Generated](docs/interface_states/state_3-movie-generated.png)
* [State 4 - No Movies](docs/interface_states/state_4-no-movies.png)
* [State 5 - Watched Badge](docs/interface_states/state_5-watched-badge.png)
* [State 6 - Details View](docs/interface_states/state_6-details-view.png)

## Communication Log (`docs/`)
I'll keep updating and saving this PDF as we exchange new messages and updates. I exported it as a PDF so you can easily view it, just keep in mind it's a work in progress since I've been developing it since Milestone 2.
* [PDF](docs/communication-log_mtm6302-final-cava0143.pdf)
* [.md](docs/communication-log_mtm6302-final-cava0143.md)

## Progress Documentation (`docs/`)
* [Progress Documentation](docs/progress-documentation.md)