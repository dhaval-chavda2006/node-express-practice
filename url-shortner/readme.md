
- design short url shortener service that take in valid URL and returns
shortened URL, redirecting the user to the previously provided URL

- Also, keep track of total visit/click on the URL

Routes:-
 POST /URL -> generate new short URL, and return shortened URL in the format example.com/random-id

 GET /:id -> Redirects the user to the original URL

 GET /URL/analytics/:id -> Returns the click for the provided short id
 ----------------------------------------------------------------------------------------------------------


 first we designed the schema in models.

 we designed one route of POST just to generate the shortID. we installed one npm package called nanoid
 it generates the shortid which help us to redirect.
