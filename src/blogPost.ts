// 1.define type alias
type BlogPost = {
  title: string;
  content: string;
  author: string;
  publishedDate?: string;
};

// 2.create a blog post
const myPost: BlogPost = {
  title: "learn typeScript",
  content: "TypeScript is a Superset of javaScript that adds staic typing",
  author: "Md Abu Saeed",
  publishedDate: "2022-10-01",
};

// 3.create a function to display the blog post
function printPost(parametar: BlogPost) {
  console.log(`title:${parametar.title}`);
  console.log(`content:${parametar.content}`);
  console.log(`author:${parametar.author}`);
  console.log(`publishedDate:${parametar.publishedDate}`);
}

// 4.print 3NO function
printPost(myPost);
