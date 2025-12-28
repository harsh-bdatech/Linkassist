# GTM Tracking Implementation Guide

This document outlines the GTM events being tracked across your LinkAssist application.

## Setup

- **GTM ID**: `GTM-W8G5RS87`
- **Environment Variable**: `NEXT_PUBLIC_GTM_ID` (set in `.env.local`)
- **Library**: `@next/third-parties/google`

## Events Being Tracked

### 1. Contact Form Submission
**Component**: [components/contact/ContactForm.jsx](components/contact/ContactForm.jsx)

#### Success Event
```javascript
event: "contact_form_submitted"
topic: string // Selected topic from dropdown
timestamp: ISO string
```

#### Error Event
```javascript
event: "contact_form_error"
error: string // Error message
timestamp: ISO string
```

### 2. CTA Buttons
**Component**: [components/landingpage/CTASection.jsx](components/landingpage/CTASection.jsx)

```javascript
event: "cta_click"
cta_text: string // "Get Started" or "Watch Demo"
section: "CTA Section"
```

### 3. Blog - Search (Navbar)
**Component**: [components/blog/SearchBox.jsx](components/blog/SearchBox.jsx)

#### Search Event
```javascript
event: "blog_search"
search_query: string // User's search query
results_count: number // Number of results found
```

#### Search Result Click
```javascript
event: "blog_search_result_click"
search_query: string // Original search query
result_title: string // Title of clicked post
result_position: number // Position in results (1-based)
result_id: string // MongoDB ID of post
```

### 4. Blog - Card Click
**Component**: [components/blog/blog-card.jsx](components/blog/blog-card.jsx)

```javascript
event: "blog_card_click"
blog_title: string // Post title
blog_category: string // Category name
blog_views: number // View count
is_trending: boolean // Whether post is trending
```

### 5. Blog - Featured Post Click
**Component**: [components/blog/featured-post.jsx](components/blog/featured-post.jsx)

```javascript
event: "featured_post_click"
blog_title: string // Post title
blog_category: string // Category name
section: "Hero Featured Post"
```

### 6. Blog - Featured Posts Carousel Click
**Component**: [components/blog/featured-posts.jsx](components/blog/featured-posts.jsx)

```javascript
event: "featured_post_click"
blog_title: string // Post title
blog_category: string // Category name
carousel_position: number // Position in carousel (0-based)
```

### 7. Blog - Grid Card Click
**Component**: [components/blog/blog-grid-with-filters.jsx](components/blog/blog-grid-with-filters.jsx)

```javascript
event: "blog_grid_card_click"
blog_title: string // Post title
blog_category: string // Category name
blog_views: number // View count
is_trending: boolean // Whether post is trending
```

### 8. Blog - Grid Search
**Component**: [components/blog/blog-grid-with-filters.jsx](components/blog/blog-grid-with-filters.jsx)

```javascript
event: "blog_grid_search"
search_query: string // Search query
results_count: number // Number of matching results
```

### 9. Blog - Category Filter
**Component**: [components/blog/blog-grid-with-filters.jsx](components/blog/blog-grid-with-filters.jsx)

```javascript
event: "blog_category_filter"
category: string // Category name
action: "selected" | "deselected" // Filter action
```

### 10. Blog - Sort Change
**Component**: [components/blog/blog-grid-with-filters.jsx](components/blog/blog-grid-with-filters.jsx)

```javascript
event: "blog_sort_change"
sort_option: string // Sort value (newest, oldest, popular, a-z)
sort_label: string // Human-readable sort label
```

### 11. Navigation to App
**Component**: [components/landingpage/Navigation.jsx](components/landingpage/Navigation.jsx)

```javascript
event: "navigation_to_app"
location: "navigation_bar" // Where the click came from
```

### 12. Pricing Plan Selected
**Component**: [components/landingpage/PricingSection.jsx](components/landingpage/PricingSection.jsx)

```javascript
event: "pricing_plan_selected"
plan_id: string // Plan ID (free, starter, pro, enterprise)
plan_name: string // Plan name
billing_cycle: string // "monthly" or "yearly"
```

## How to Add GTM Tracking to New Components

1. **Import the function**:
   ```javascript
   import { sendGTMEvent } from '@/lib/gtm';
   ```

2. **Mark component as client component**:
   ```javascript
   'use client'
   ```

3. **Call sendGTMEvent on user interactions**:
   ```javascript
   sendGTMEvent({
     event: "your_event_name",
     property1: "value1",
     property2: "value2",
   });
   ```

## Navigation & Redirects

For redirecting to the app subdomain or external URLs, use the redirect utility:

**Utility Functions** ([lib/redirect.js](lib/redirect.js)):
- `redirectToApp(path)` - Redirect to app subdomain (same window)
- `openAppInNewTab(path)` - Open app subdomain in new tab
- `redirectTo(url)` - Redirect to any URL
- `openInNewTab(url)` - Open any URL in new tab

**Example Usage**:
```javascript
import { redirectToApp } from '@/lib/gtm';

// Redirect to app
const handleGetStarted = () => {
  redirectToApp(); // Goes to https://app.linkassist.ai
};

// With path
const handleSignup = () => {
  redirectToApp('/signup?plan=pro'); // Goes to https://app.linkassist.ai/signup?plan=pro
};

// In new tab
const handleOpenApp = () => {
  openAppInNewTab();
};
```

**Environment Variables**:
- `NEXT_PUBLIC_APP_URL` - App subdomain URL (default: https://app.linkassist.ai)

## Testing

To test GTM in development:
1. Open DevTools → Console
2. Check for `dataLayer` object: `window.dataLayer`
3. Perform an action and verify events are pushed:
   ```javascript
   console.log(window.dataLayer);
   ```

## Page View Tracking

Google Analytics automatically tracks page views on client-side navigation. No additional setup needed.

## Additional Notes

- All components using GTM must be client components (`'use client'`)
- GTM loads automatically in all environments (development & production)
- The `sendGTMEvent` function from `@next/third-parties` is the official, recommended approach
- Events are pushed to the GTM `dataLayer` object
- Always use the redirect utility for external/subdomain redirects instead of `router.push()`
