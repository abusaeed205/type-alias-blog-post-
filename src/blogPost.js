// 2.create a blog post
var myPost = {
    title: "learn typeScript",
    content: "TypeScript is a Superset of javaScript that adds staic typing",
    author: "Md Abu Saeed",
    publishedDate: "2022-10-01",
};
// 3.create a function to display the blog post
function printPost(parametar) {
    console.log("title:".concat(parametar.title));
    console.log("content:".concat(parametar.content));
    console.log("author:".concat(parametar.author));
    console.log("publishedDate:".concat(parametar.publishedDate));
}
// 4.print 3NO function
printPost(myPost);
