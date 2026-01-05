# Solicitation Chief of Staff

A replica of the OpenGov Procurement solicitation authoring system, built using OpenGov component patterns and MUI.

## Features

- **Document Editor** - Rich text editing with Tiptap
- **Document Outline** - Navigate between document sections
- **Project Management** - Edit project properties, manage attachments, review checklist
- **Edit/Preview Mode** - Toggle between editing and preview modes

## Setup

```bash
npm install
npm run dev
```

## Components

- **SolicitationAuthoringPage** - Main page component
- **RichTextEditor** - Tiptap-based rich text editor with formatting toolbar
- **Theme** - OpenGov-inspired MUI theme

## Structure

```
src/
├── pages/
│   └── SolicitationAuthoringPage.tsx
├── components/
│   └── RichTextEditor.tsx
└── theme/
    └── index.ts
```

## OpenGov Component Patterns

This project follows OpenGov component patterns from the Seamstress design system:
- PageHeaderComposable pattern for page headers
- NavBar pattern for navigation
- Theme tokens for consistent styling
- Two-column layout patterns
