# Frontend Mentor - Interactive rating component solution

This is my solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).

## Table of contents

* [Overview](https://www.google.com/search?q=%23overview)
* [The challenge](https://www.google.com/search?q=%23the-challenge)
* [Links](https://www.google.com/search?q=%23links)


* [My process](https://www.google.com/search?q=%23my-process)
* [Built with](https://www.google.com/search?q=%23built-with)
* [What I learned](https://www.google.com/search?q=%23what-i-learned)
* [AI Collaboration](https://www.google.com/search?q=%23ai-collaboration)


* [Author](https://www.google.com/search?q=%23author)

## Overview
![](./screenshot.jpg)
![](./screenshot_2.jpg)
### The challenge

Users should be able to:

* Select a rating number from 1 to 5.
* See a "Thank you" card after clicking submit.
* Experience a smooth transition when the card changes.
* Save the rating even if they refresh the page (LocalStorage).

### Links

* Solution URL: [https://github.com/ammar-antar/interactive-rating-component]
* Live Site URL: [https://ammar-antar.github.io/interactive-rating-component]

## My process

### Built with

* Semantic HTML5 markup
* CSS Custom Properties (Variables)
* Flexbox & CSS Grid
* Vanilla JavaScript

### What I learned

This project helped me understand how to build interactive elements. Here are the main things I learned:

#### 1. Rating Logic

I learned how to manage user selection. I used JavaScript to:

* Disable the submit button until a number is picked.
* Highlight the selected number using an `.active` class.
* Capture the value to show it in the final message.

#### 2. LocalStorage

I learned how to make the data "sticky." By using `localStorage`, the website remembers if the user already rated the service, even if they close the browser.

#### 3. Fade-in Animation

I learned that you cannot animate `display: none`. Instead, I used `opacity` and `transform` to create a smooth "Fade-in" effect when the Thank You card appears.

```css
/* Example of the fade-in effect */
.state-card {
  opacity: 0;
  transform: translateX(-20px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.state-card.fade-in {
  opacity: 1;
  transform: translateX(0);
}

```
## Author

* Frontend Mentor - [@ammar-antar](https://www.frontendmentor.io/profile/yourusername)
* Email - [ammar.antarh@gmail.com](mailto:ammar.antarh@gmail.com)

