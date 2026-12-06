---
title: "Kotlin Testing Tips with Mockito"
description: "Practical conventions for writing readable Kotlin unit tests with mockito-kotlin: naming, mocking defaults, inferred matchers, and assertions."
slug: "kotlin-tips-tests-and-mockito"
date: 2021-07-04T18:28:35.334Z
topic: "Kotlin"
tags: ["Kotlin", "Testing"]
draft: true
---

If you are migrating a Java codebase that relies on Mockito to Kotlin, adopting [mockito-kotlin](https://github.com/mockito/mockito-kotlin) removes most of the friction around reserved keywords and type inference.

## Descriptive test names

Kotlin allows backticked method names in tests, making behavior descriptions far easier to scan than camelCase or snake_case:

```kotlin
@Test
fun `should save record and return generated id`() {
    // test body
}
```

## `on` for defaults, `whenever` for overrides

Because `when` is a reserved keyword in Kotlin, `mockito-kotlin` exposes `whenever()`. Use `on` inside `mock {}` for shared default stubs, and `whenever` inside individual tests for scenario-specific overrides:

```kotlin
private val redisService: RedisService = mock {
    on { save(any()) } doReturn UUID.randomUUID()
}

@Test
fun `should handle custom id`() {
    whenever(redisService.save(any())) doReturn UUID.randomUUID()
}
```

## Arrange, Act, Assert

Structure every test into three clear blocks: preparation (stubs and inputs), execution (the unit under test), and verification (assertions):

```kotlin
@Test
fun `should process payload`() {
    whenever(redisService.save(any())) doReturn UUID.randomUUID()

    val actual = service.process(data)

    Assertions.assertEquals(expected, actual)
}
```

## Type-inferred matchers

With `mockito-kotlin`, `any()` infers the target type automatically unless a method is overloaded:

```kotlin
private val service: Service = mock {
    on { save(any<Long>()) } doReturn UUID.randomUUID()
    on { save(any<DataDTO>()) } doReturn UUID.randomUUID()
}
```

## Grouping assertions with `with`

When asserting multiple fields on a data class, `with(actual)` keeps assertions concise and readable:

```kotlin
with(actual) {
    assertEquals(expected.id, id)
    assertEquals(expected.name, name)
    assertEquals(expected.date, date)
}
```
