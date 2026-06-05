// Floating Hearts ❤️
setInterval(() => {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}, 400);

const pages = [

`
<h1>The Day We Met 🐻‍❄️</h1>

<p>
Out of all the days this year,
that day will always be special to me.
</p>

<p>
Our Polar Bear date wasn't just our first date.
</p>

<p>
It was the day I met a girl who would
completely change my life.
</p>

<p>
I didn't know it then,
neither did you.
</p>

<p>
You hated me 😭❤️
but that day was the beginning
of something beautiful.
</p>
`,

`
<h1>Your Birthday 🎂</h1>

<p>
You had so many people you could have spent
your birthday with.
</p>

<p>
Yet you chose to spend it with me.
</p>

<p>
I don't think you'll ever understand
how special that made me feel.
</p>

<p>
That day wasn't just your birthday.
</p>

<p>
It became one of my favorite memories too.
</p>

<p>
I'll always remember feeding you
for the first time ❤️
</p>
`,

`
<h1>Our Last Day Together 🥺</h1>

<p>
Before we left for our vacations,
we got one last perfect day together.
</p>

<p>❤️ We cuddled</p>
<p>❤️ We kissed</p>
<p>❤️ We laughed</p>
<p>❤️ We ate lychees together</p>

<p>
And for a little while,
everything felt perfect.
</p>
`,

`
<h1>Why I Love You ❤️</h1>

<p>❤️ Your Kindness</p>
<p>You have one of the kindest hearts I've ever known.</p>

<p>❤️ Your Beauty</p>
<p>Every time I look at you, I still get butterflies.</p>

<p>❤️ The Way You Care</p>
<p>You make me feel loved in ways I never knew I needed.</p>
`,

`
<h1>My Favorite Pictures Of You ❤️📸</h1>

<div class="gallery">

    <img src="images/may1.jpeg">
    <img src="images/may2.jpeg">
    <img src="images/may3.jpeg">
    <img src="images/may4.jpeg">

</div>
`,

`
<h1>To My Puchku ❤️</h1>

<p>
Thank God we met.
</p>

<p>
Thank you for every smile,
every hug,
every kiss,
every late night conversation,
and every memory we've made together.
</p>

<p>
One month with you has given me
memories I'll cherish forever.
</p>

<p>
And I can't wait to make many more.
</p>

<p>
No matter how many places we go,
how many memories we make,
or how much time passes,
I'm really glad that it's you ❤️
</p>

<h2 style="color:white;margin-top:25px;">
Forever Yours ❤️
<br>
Anshu MWAHHHH
</h2>
`

];

let currentPage = 0;

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", showNextPage);

function showNextPage() {

    const container = document.querySelector(".container");

    container.innerHTML = `
        ${pages[currentPage]}
        <button id="nextBtn">
            ${currentPage === pages.length - 1 ? "❤️" : "Next ❤️"}
        </button>
    `;

    currentPage++;

    if (currentPage < pages.length) {

        document
            .getElementById("nextBtn")
            .addEventListener("click", showNextPage);

    } else {

        document
            .getElementById("nextBtn")
            .style.display = "none";

    }
}