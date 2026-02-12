// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="install.html"><strong aria-hidden="true">1.</strong> Getting Started</a></li><li class="chapter-item expanded "><a href="create_project.html"><strong aria-hidden="true">2.</strong> Create Project</a></li><li class="chapter-item expanded "><a href="incremental_build.html"><strong aria-hidden="true">3.</strong> Incremental Build</a></li><li class="chapter-item expanded "><a href="config/module.html"><strong aria-hidden="true">4.</strong> Build Config</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="config/build_flags.html"><strong aria-hidden="true">4.1.</strong> Build Flags</a></li><li class="chapter-item expanded "><a href="config/profiles.html"><strong aria-hidden="true">4.2.</strong> Profiles</a></li><li class="chapter-item expanded "><a href="config/check.html"><strong aria-hidden="true">4.3.</strong> Check</a></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.</strong> Other Commands</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">5.1.</strong> clean</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.2.</strong> fmt</div></li></ol></li><li class="chapter-item expanded "><a href="capi/index.html"><strong aria-hidden="true">6.</strong> C/C++ API</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="capi/defines.html"><strong aria-hidden="true">6.1.</strong> Defines</a></li><li class="chapter-item expanded "><a href="capi/module.html"><strong aria-hidden="true">6.2.</strong> Module</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">6.3.</strong> Panic</div></li><li class="chapter-item expanded "><a href="capi/patching.html"><strong aria-hidden="true">6.4.</strong> Patching</a></li><li class="chapter-item expanded "><a href="capi/hooking.html"><strong aria-hidden="true">6.5.</strong> Hooking</a></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
