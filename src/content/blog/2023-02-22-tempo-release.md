---
title: "Tempo: A Kotlin DSL for Date Manipulation"
description: "Introducing Tempo, a lightweight Kotlin library providing extension functions and a DSL for concise date parsing and updates."
slug: "tempo-release"
date: 2023-02-22T21:23:29.394Z
topic: "Projects"
tags: ["Kotlin"]
draft: true
projectSlug: "tempo"
---

Working with date conversions across `String`, `LocalDate`, `Instant`, and `YearMonth` in JVM code often means repeating verbose formatter boilerplate. [Tempo](https://github.com/diasandre/tempo) provides a small Kotlin DSL to express parsing, conversion, and field adjustments declaratively.

```kotlin
val actual: YearMonth = "2022-01-01".handle {
    input {
        pattern = LOCAL_DATE_PATTERN
    }
    output {
        type = OUTPUT_TYPE.YEAR_MONTH
    }
}
```

You can also apply fixed overrides or relative arithmetic inside the same block:

```kotlin
val actual: YearMonth = "2022-01-01".handle {
    input {
        pattern = LOCAL_DATE_PATTERN
    }
    output {
        type = OUTPUT_TYPE.YEAR_MONTH
        update {
            day = Day(1)
            month = Month(2, OPERATION_TYPE.PLUS)
            year = Year(2020)
        }
    }
}
```

Source code and documentation are available on [GitHub](https://github.com/diasandre/tempo).
