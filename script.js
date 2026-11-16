const reviewStorageKey = 'losPollosHermanosReviews';
const sampleReviews = [
    { name: 'Sofia M.', rating: 5, text: 'The chicken tacos were so fresh, and the team made us feel right at home. We will definitely be back!', date: '2025-02-14' },
    { name: 'Daniel R.', rating: 4, text: 'Great portions and a lovely atmosphere. The roasted salsa was a highlight.', date: '2025-02-08' },
    { name: 'Maya T.', rating: 5, text: 'Came in with the family and everyone found something they loved. The churros disappeared fast!', date: '2025-01-29' },
    { name: 'Ethan P.', rating: 3, text: 'Tasty food and friendly service. I would love a few more vegetarian choices next time.', date: '2025-01-17' },
    { name: 'Lucia G.', rating: 4, text: 'The carnitas were tender and full of flavor. A cozy spot for a relaxed dinner.', date: '2025-01-05' }
];

const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('#primary-nav');
const reviewList = document.querySelector('#review-list');
const reviewForm = document.querySelector('#review-form');
const formMessage = document.querySelector('#form-message');

function isValidReview(review) {
    return review
        && typeof review.name === 'string'
        && typeof review.text === 'string'
        && Number.isInteger(Number(review.rating))
        && Number(review.rating) >= 1
        && Number(review.rating) <= 5
        && typeof review.date === 'string'
        && !Number.isNaN(Date.parse(review.date));
}

function loadReviews() {
    const savedReviews = localStorage.getItem(reviewStorageKey);
    if (savedReviews === null) {
        localStorage.setItem(reviewStorageKey, JSON.stringify(sampleReviews));
        return sampleReviews;
    }

    const parsedReviews = JSON.parse(savedReviews);
    if (!Array.isArray(parsedReviews) || !parsedReviews.every(isValidReview)) {
        throw new Error('Saved reviews have an unexpected format.');
    }
    return parsedReviews;
}

function formatReviewDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getLocalDate() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${today.getFullYear()}-${month}-${day}`;
}

function renderReviews(reviews) {
    reviewList.replaceChildren();

    reviews.forEach((review) => {
        const card = document.createElement('article');
        card.className = 'review-card';

        const stars = document.createElement('p');
        stars.className = 'review-stars';
        stars.textContent = `${'★'.repeat(Number(review.rating))}${'☆'.repeat(5 - Number(review.rating))}`;
        stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);

        const quote = document.createElement('blockquote');
        quote.textContent = review.text;

        const meta = document.createElement('div');
        meta.className = 'review-meta';

        const name = document.createElement('span');
        name.className = 'review-name';
        name.textContent = review.name;

        const date = document.createElement('time');
        date.className = 'review-date';
        date.dateTime = review.date;
        date.textContent = formatReviewDate(review.date);

        meta.append(name, date);
        card.append(stars, quote, meta);
        reviewList.append(card);
    });
}

if (reviewList && reviewForm && formMessage) {
    try {
        renderReviews(loadReviews());
    } catch (error) {
        console.error('Unable to load reviews from local storage.', error);
        formMessage.textContent = 'Reviews could not be loaded from this browser. Please check your browser storage settings.';
        formMessage.classList.add('error');
    }

    reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();
        formMessage.textContent = '';
        formMessage.classList.remove('error');

        if (!reviewForm.reportValidity()) return;

        const formData = new FormData(reviewForm);
        const newReview = {
            name: String(formData.get('name')).trim(),
            rating: Number(formData.get('rating')),
            text: String(formData.get('review')).trim(),
            date: getLocalDate()
        };

        if (!newReview.name || !newReview.text) {
            formMessage.textContent = 'Please complete every field before submitting.';
            formMessage.classList.add('error');
            return;
        }

        try {
            const reviews = loadReviews();
            const updatedReviews = [newReview, ...reviews];
            localStorage.setItem(reviewStorageKey, JSON.stringify(updatedReviews));
            renderReviews(updatedReviews);
            reviewForm.reset();
            formMessage.textContent = 'Thanks for sharing your review! It has been added.';
        } catch (error) {
            console.error('Unable to save review to local storage.', error);
            formMessage.textContent = 'Your review could not be saved. Please check your browser storage settings and try again.';
            formMessage.classList.add('error');
        }
    });
}

if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
        primaryNav.classList.toggle('is-open', !isOpen);
    });

    primaryNav.addEventListener('click', (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            navToggle.setAttribute('aria-expanded', 'false');
            primaryNav.classList.remove('is-open');
        }
    });
}
