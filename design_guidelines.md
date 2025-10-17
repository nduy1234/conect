# Design Guidelines for Connect - Startup Networking Mobile App

## Design Approach
**Reference-Based Approach**: Draw inspiration from LinkedIn (professional networking), Instagram (social engagement), and Linear (modern UI polish) to create a startup-focused networking platform that balances professionalism with approachability.

## Core Design Principles
1. **Mobile-First Excellence**: Every interaction optimized for thumb-friendly navigation
2. **Professional Yet Approachable**: Sophisticated without being corporate
3. **Glass Morphism & Depth**: Layered, translucent surfaces create visual hierarchy
4. **Startup Energy**: Vibrant yet refined color palette reflecting innovation

## Color Palette

### Primary Colors (Dark & Light Mode)
- **Primary Brand**: 245 85% 63% (Vibrant indigo - represents innovation and trust)
- **Primary Light**: 245 90% 75% (For hover states and accents)
- **Primary Dark**: 245 75% 50% (For active states)

### Secondary Colors
- **Secondary**: 280 70% 65% (Purple accent - creativity and ambition)
- **Success**: 142 71% 45% (For positive actions, connections made)
- **Warning**: 38 92% 50% (Notifications, pending requests)
- **Info**: 199 89% 48% (Messages, updates)

### Background & Surface (Dark Mode Primary)
- **Background**: 240 15% 8% (Deep charcoal base)
- **Background Secondary**: 240 12% 12% (Card backgrounds)
- **Surface Glass**: 240 15% 15% / 40% opacity (Translucent overlays)
- **Surface Elevated**: 240 10% 18% (Modal backgrounds)

### Background & Surface (Light Mode)
- **Background**: 240 20% 98% (Soft off-white)
- **Background Secondary**: 0 0% 100% (Pure white cards)
- **Surface Glass**: 240 20% 100% / 60% opacity (Light translucent)

### Text Colors
- **Foreground**: 240 10% 95% (Dark mode primary text)
- **Foreground Secondary**: 240 5% 70% (Supporting text)
- **Foreground Muted**: 240 5% 50% (Placeholders, metadata)

## Typography

### Font Families
- **Primary**: Inter (body text, UI elements) - clean, highly legible for mobile
- **Display**: Plus Jakarta Sans (headings, brand text) - modern, startup-friendly
- **Monospace**: JetBrains Mono (code snippets, tech content)

### Type Scale (Mobile-Optimized)
- **Hero Heading**: text-4xl font-bold (onboarding, welcome screens)
- **Section Heading**: text-2xl font-bold (page titles)
- **Card Title**: text-lg font-semibold (conversation names, startup names)
- **Body Text**: text-base (messages, descriptions)
- **Caption**: text-sm (metadata, timestamps)
- **Micro**: text-xs (badges, labels)

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 3, 4, 6, 8, 12, 16** for consistent spacing
- **Component padding**: p-4 to p-6
- **Section gaps**: space-y-6 to space-y-8
- **Card margins**: mb-4 to mb-6
- **Element spacing**: gap-3 to gap-4

### Container Constraints
- **Max width**: Full viewport (mobile-first)
- **Safe area**: px-4 for content (avoiding notches/edges)
- **Bottom nav clearance**: pb-20 on scrollable content

## Component Library

### Navigation
- **Bottom Tab Bar**: Fixed 64px height, glass-effect background with blur, 5 primary tabs (Home, Profile, Resources, Messages, Startups)
- **Top App Bar**: 56px height, transparent with blur on scroll, back button left, actions right
- **Tab Indicators**: 3px bottom border with primary color, icon + label combination

### Cards & Surfaces
- **Startup Profile Cards**: Rounded-2xl, glass-effect, gradient border top, avatar + name + bio layout, horizontal scrollable grid
- **Message Cards**: Rounded-xl, subtle hover lift, avatar left, content right, unread indicator
- **Resource Cards**: Rounded-xl, featured image top, gradient overlay, text overlay bottom third
- **Glass Cards**: backdrop-blur-xl, border opacity 20%, subtle shadow-lg

### Forms & Inputs
- **Input Fields**: Rounded-xl, glass-effect background, icon prefix (left 12px), 48px height for touch targets
- **Buttons Primary**: Rounded-xl, gradient-primary background, shadow-glow on hover, 48px min height
- **Buttons Secondary**: Rounded-xl, border-2 with primary color, glass background
- **Toggle Switches**: iOS-style, primary color active state

### Messaging Components
- **Conversation List Item**: 72px height, avatar 48px, two-line layout (name + preview), timestamp right-aligned
- **Chat Bubbles**: Rounded-2xl (outgoing: primary gradient, incoming: surface-elevated), max-width 75%, tail-less design
- **Message Input**: Fixed bottom, glass-effect, rounded-full input, attachment icons left, send button right

### Avatars & Media
- **Profile Avatars**: Circular, gradient ring (2px), sizes: sm (32px), md (48px), lg (80px), xl (120px)
- **Company Logos**: Rounded-xl, subtle border, consistent 56px sizing in lists
- **Media Previews**: Rounded-lg, 16:9 aspect ratio, play icon overlay for videos

### Status & Feedback
- **Success Toast**: Bottom sheet style, glass background, success color accent, auto-dismiss 3s
- **Loading States**: Skeleton screens with glass-effect shimmer, spinner for actions
- **Empty States**: Centered icon + headline + description, call-to-action button below

### Action Sheets & Modals
- **Bottom Sheets**: Slide up from bottom, rounded-t-3xl, drag handle top, glass background
- **Full Modals**: Slide up full screen, close button top-left, title centered
- **Action Dialogs**: Centered overlay, rounded-2xl, glass-effect, blur background

## Visual Treatments

### Gradients
- **Primary Gradient**: Linear from primary to primary-light (45deg)
- **Background Gradient**: Subtle radial from background to background-secondary
- **Card Hover**: Subtle primary glow overlay (5% opacity)

### Shadows & Depth
- **Elevated Cards**: shadow-lg with primary tint
- **Glass Cards**: shadow-glass (soft, diffused)
- **Active States**: shadow-glow (colored, vibrant)
- **Floating Action**: shadow-xl with strong elevation

### Borders & Dividers
- **Card Borders**: 1px, border color with 10% opacity
- **Dividers**: 1px, border-light color
- **Focus Rings**: 2px, primary color, 2px offset

## Interaction Patterns

### Gestures
- **Swipe Back**: Edge swipe to navigate back (iOS-style)
- **Pull to Refresh**: On feed and message lists
- **Swipe Actions**: Reveal secondary actions on conversation items (archive, mute)
- **Long Press**: Context menu on cards and messages

### Transitions
- **Page Transitions**: Slide left/right (300ms ease-out)
- **Modal Transitions**: Slide up (250ms ease-in-out)
- **Card Animations**: Scale + opacity on tap (150ms)
- **Loading**: Pulse animation on skeletons

### Touch Targets
- **Minimum Size**: 44x44px for all interactive elements
- **Spacing**: 8px minimum between adjacent touch targets
- **Feedback**: Immediate visual response on touch (opacity or scale change)

## Images & Media

### Hero/Onboarding Screens
- **Welcome Screen**: Large gradient background with floating abstract shapes, centered brand mark, no photographic image
- **Onboarding Options**: Icon-based illustrations (network, collaborate, explore), gradient backgrounds per option

### Profile & Feed
- **Profile Header**: Optional user-uploaded cover photo (16:9), gradient overlay if no photo
- **Startup Cards**: Featured photos of workspace/product (4:3 ratio), gradient overlay bottom third
- **Resource Thumbnails**: Article/guide cover images (16:9), subtle gradient overlay

### Messaging
- **Media Attachments**: Full-width previews in chat, rounded corners, lightbox on tap
- **Shared Content**: Rich previews with thumbnail, title, description layout

This mobile app design emphasizes professional networking with a modern, startup-friendly aesthetic through glass morphism, vibrant gradients, and mobile-optimized interaction patterns.