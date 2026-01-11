# Documentation

This directory contains architecture and design documentation for Finance Saathi.

## Files

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Comprehensive architecture documentation including process flow, technology stack, code examples, and deployment details
- **[architecture-diagram.mmd](./architecture-diagram.mmd)** - Standalone Mermaid diagram showing the application's process flow

## Viewing the Diagram

The `architecture-diagram.mmd` file contains a Mermaid flowchart that can be viewed:

1. **On GitHub**: GitHub automatically renders Mermaid diagrams in `.mmd` files
2. **In VS Code**: Install the "Markdown Preview Mermaid Support" extension
3. **Online**: Copy the content and paste it into [Mermaid Live Editor](https://mermaid.live/)

## Architecture Overview

The Finance Saathi application follows a modern client-server architecture:

- **Frontend**: React + TypeScript + TailwindCSS
- **Backend**: Supabase (PostgreSQL, Authentication, Edge Functions)
- **Data Flow**: User → Frontend → Supabase APIs → Backend Services → Response → UI Update
