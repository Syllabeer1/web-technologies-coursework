document.getElementById("navmenu").innerHTML = `
<button class="menu-toggle" id="menu-toggle">&#9776;</button>
    <ul class="nav-links" id="nav-links">
        <li><a href="me.html">Me</a></li>
        <li><a href="report.html">Redovisa</a></li>
        <li><a href="about.html">Om</a></li>
        <li><a href="fetch.html">Fetch</a></li>
        <li><a href="dom.html">DOM</a></li>
        <li><a href="duckhunt.html">Duckhunt</a></li>
        <li><a href="onepage.html">SPUNF, KMOM03 webbsida</a></li>
        <li><a href="project.html">Projekt Hannibal</a></li>
</ul>
`

// Get the hamburger menu button element by its ID
const menuToggle = document.getElementById('menu-toggle')

// Get the navigation links container by its ID
const navLinks = document.getElementById('nav-links')

// Add a click event listener to the menu button
menuToggle.addEventListener('click', () => {
  // Toggle the 'show' class on the nav links to show/hide the menu
  navLinks.classList.toggle('show')
})