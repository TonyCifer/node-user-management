// set cache to false or else we won't get any fresh data
const swup = new Swup({
    cache: false
});

// update active tab underline
function updateActivePage() {
    const links = document.querySelectorAll('.navbar-nav .nav-link');
    const page = window.location.pathname;

    links.forEach(l => {
        l.classList.remove('active');

        if (page === l.getAttribute('href')) {
            l.classList.add('active');
        }
    })
}

// make table data clickable -> update
function registerClickableRows() {
    const rows = document.querySelectorAll('.clickable-row')
    
    rows.forEach(r => {
        r.addEventListener('click', function() {
            swup.navigate(this.dataset.path);
            // window.location.href = this.dataset.path;
        });
    });
}

// manual form handling/transition for swup
// otherwise it reloads the page and is choppy
function handleFormTransition() {
    const forms = document.querySelectorAll('form');

    forms.forEach(f => {
        f.addEventListener('submit', async function(e) {
            e.preventDefault(); // don't submit form
            const formData = new FormData(this);
            try {
                await fetch(this.action, {
                    method: this.method,
                    body: new URLSearchParams(formData),
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    redirect: 'manual'
                })

                swup.navigate('/');
            } catch(e) {
                console.error('Form Error: ', e)
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateActivePage();
    registerClickableRows();
    handleFormTransition();
});

// swup hooks, content replace helps since we don't reload page
swup.hooks.on('page:view', updateActivePage);
swup.hooks.on('content:replace', () => {
    registerClickableRows();
    handleFormTransition();
});
