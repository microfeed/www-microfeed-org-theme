import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import { CopyTextButton } from "@/components/CopyTextButton"
import { GitHubStarButton } from "@/components/GitHubStarButton"
import { SearchTrigger } from "@/components/SearchTrigger"
import {
  type ProductScreenshot,
  ScreenshotCarousel,
} from "@/components/ScreenshotCarousel"
import { ThemeMenu } from "@/components/ThemeMenu"
import "@/styles/theme.css"

const copyButtonRoots = document.querySelectorAll<HTMLElement>(
  "[data-copy-button-root]"
)

copyButtonRoots.forEach((copyButtonRoot) => {
  const copyable = copyButtonRoot.closest<HTMLElement>("[data-copyable]")
  const copyValue = copyable?.querySelector<HTMLElement>("[data-copy-value]")
  const text = copyValue?.textContent?.trim()
  const label = copyButtonRoot.dataset.copyLabel ?? "text"

  if (text) {
    flushSync(() => {
      createRoot(copyButtonRoot).render(
        <CopyTextButton label={label} text={text} />
      )
    })
  }
})

const themeMenuRoot = document.querySelector<HTMLElement>(
  "#microfeed-theme-menu-root"
)

if (themeMenuRoot) {
  flushSync(() => {
    createRoot(themeMenuRoot).render(<ThemeMenu />)
  })
}

const searchRoot = document.querySelector<HTMLElement>(
  "#microfeed-search-trigger-root"
)

if (searchRoot) {
  flushSync(() => {
    createRoot(searchRoot).render(<SearchTrigger />)
  })
}

const githubStarRoot = document.querySelector<HTMLElement>(
  "#microfeed-github-star-root"
)

if (githubStarRoot) {
  const iconUrl = githubStarRoot.dataset.iconUrl

  if (iconUrl) {
    flushSync(() => {
      createRoot(githubStarRoot).render(
        <GitHubStarButton iconUrl={iconUrl} />
      )
    })
  }
}

const screenshotCarouselRoot = document.querySelector<HTMLElement>(
  "#microfeed-product-carousel-root"
)

if (screenshotCarouselRoot) {
  const screenshotDefinitions = [
    {
      alt: "The microfeed admin home page showing public access links, recent project updates, and the setup checklist",
      label: "Launch with a guided setup checklist",
      src: screenshotCarouselRoot.dataset.homeImageUrl,
      width: 3192,
      height: 2238,
    },
    {
      alt: "The microfeed MCP Server settings showing the server URL and steps to connect an AI app",
      label: "Connect AI assistants with MCP",
      src: screenshotCarouselRoot.dataset.mcpServerImageUrl,
      width: 3192,
      height: 2238,
    },
    {
      alt: "Codex uses the microfeed MCP connection to list recent posts and save an unpublished changelog draft",
      label: "Draft a post with Codex and MCP",
      src: screenshotCarouselRoot.dataset.codexMcpImageUrl,
      width: 2566,
      height: 2324,
    },
    {
      alt: "The microfeed API overview with API access, documentation, agent instructions, and request examples",
      label: "Build integrations with the REST API",
      src: screenshotCarouselRoot.dataset.apiOverviewImageUrl,
      width: 3192,
      height: 2238,
    },
    {
      alt: "The microfeed admin interface managing published site files including llms.txt, robots.txt, and sitemap.xml",
      label: "Customize files published with your site",
      src: screenshotCarouselRoot.dataset.siteFilesImageUrl,
      width: 3192,
      height: 2238,
    },
    {
      alt: "A coding agent deploys microfeed to Cloudflare and reports the resources it created",
      label: "Deploy to Cloudflare with a coding agent",
      src: screenshotCarouselRoot.dataset.deployImageUrl,
      width: 2476,
      height: 2162,
    },
  ]

  const screenshots = screenshotDefinitions.filter(
    (screenshot): screenshot is ProductScreenshot =>
      typeof screenshot.src === "string" && screenshot.src.length > 0
  )

  flushSync(() => {
    createRoot(screenshotCarouselRoot).render(
      <ScreenshotCarousel screenshots={screenshots} />
    )
  })
}

const header = document.querySelector<HTMLElement>(
  "[data-microfeed-site-header]"
)

if (header) {
  let updateScheduled = false

  const updateHeader = () => {
    header.classList.toggle("is-compact", window.scrollY > 48)
    updateScheduled = false
  }

  const scheduleUpdate = () => {
    if (updateScheduled) return
    updateScheduled = true
    window.requestAnimationFrame(updateHeader)
  }

  updateHeader()
  window.addEventListener("scroll", scheduleUpdate, { passive: true })
}
