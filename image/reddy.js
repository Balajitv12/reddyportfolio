
function setActive(element) {
    // Remove active class from all links
    document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
    // Add active class to the clicked one
    element.classList.add('active');
}
