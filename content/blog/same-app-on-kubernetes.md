---
title: "Same app, new home: Travel Memory moves to Kubernetes"
description: "We already ran this app on AWS servers. Packing it for Kubernetes taught us four things the tutorials say very quietly."
date: 2026-12-21
category: Cloud & DevOps
tags: [kubernetes, docker, microservices, learning]
---

Earlier this year we deployed [Travel Memory](/projects/travel-memory-aws/), an open-source travel journal, on AWS servers. This time we kept the app and changed the house: Docker images and Kubernetes.

It's a practice project, and that's the point. Practice is where mistakes are cheap.

## Three pieces, three boxes

A React website, an API and a MongoDB database. Each one gets its own container and its own Kubernetes files, so each can be updated or restarted without touching the others.

Easy to draw. Then come the small surprises.

## Four things worth knowing

**1. The website remembers the address it was built with.** The API's address is written into the React files when the image is *built*. Change the setting later on the running container and nothing happens. It has to be right at build time, and it has to be an address the visitor's browser can reach.

**2. A Kubernetes Secret isn't really secret.** The value is only encoded, not encrypted. Anyone who can read the file can read the password. So real credentials never go into Git, and production deserves a proper secret manager.

**3. Containers forget.** Restart one and its files are gone. A travel journal without its photos is just a list of dates, so the database needs storage that outlives the container, and so do uploads.

**4. Names matter.** In a second exercise we ran four small services with Docker Compose: users, products, orders and a gateway in front. The gateway finds the others by *name*. One wrong letter, and everything is healthy while nothing works.

## Should your project use Kubernetes?

Probably not on day one. For one website and one database, a single well-kept server is simpler and cheaper. Kubernetes earns its place when you have several parts to update often, and downtime starts to hurt.

Knowing how to use a tool is useful. Knowing when to leave it in the box is worth more.

*Curious? The code is public: [Travel Memory on Kubernetes](https://github.com/ibrahimasamake/Kubernetes) and [the four small services](https://github.com/ibrahimasamake/Microservices-Task). The original app is by [UnpredictablePrashant](https://github.com/UnpredictablePrashant/TravelMemory).*
