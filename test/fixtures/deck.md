---
# The tests' own deck: one slide of each type, and everything build handles.
# Don't edit it to try things out; use examples/. A change here changes test/snapshots/.
title: "Test deck: every type"
description: One slide of each type, for the snapshot test.
accent: '#12467A'
theme: dark
charts: [echarts]
page-numbering: true
transition: slide
---

# Headline

## Only text, centred and big

---

![Wide](assets/wide.svg)
![Tall](assets/tall.svg)

---

<!-- .slide: class="light" -->

## Figure

Text, then pictures.

![Wide](assets/wide.svg)
Its caption.

---

<!-- .slide: class="cards" -->

## Sections

### One
First section.

### Two
Second section. <!-- .element: class="fragment" -->

--

<!-- .slide: class="spectrum dark" data-background-color="theme-2" -->

## Below

### Three
A vertical slide.

### Four
With a fill.

---

<!-- .slide: class="split" -->

# Split

## The opening

- Then the rest
- On the right

---

<!-- .slide: class="prose" -->

## Prose

A paragraph, then code that ends a script tag:

```html
<script>alert(1)</script>
```

Note:
Speaker notes stay hidden.

---

<!-- .slide: class="dark" data-background-image="assets/wide.svg" data-tint="theme-3" -->

# On a background picture

---

## Charts

![Slides each quarter](assets/quarters.csv "bar")

<div data-chart="echarts" data-config='{"xAxis":{"data":["Q1","Q2"]},"yAxis":{},"series":[{"type":"bar","data":[12,18]}]}'></div>

---

![A missing picture](assets/not-here.svg)
