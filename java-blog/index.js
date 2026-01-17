class BlogPost {
  constructor(title, content, author) {
    this.title = title;
    this.content = content;
    this.author = author;
    this.createdAt = new Date();
  }
}

class BlogUser {
  constructor(username, fullName) {
    this.username = username;
    this.fullName = fullName;
    this.posts = [];
  }

  createPost(title, content) {
    const post = new BlogPost(title, content, this.username);
    this.posts.push(post);
  }

  editPost(index, newTitle, newContent) {
    if (index >= 0 && index < this.posts.length) {
      this.posts[index].title = newTitle;
      this.posts[index].content = newContent;
    }
  }

  deleteLastPost() {
    this.posts.pop();
  }

  renderPosts(container) {
    const userDiv = document.createElement("div");
    userDiv.className = "user-section";

    const userTitle = document.createElement("h2");
    userTitle.textContent = this.fullName;
    userDiv.appendChild(userTitle);

    this.posts.forEach(post => {
      const postDiv = document.createElement("div");
      postDiv.className = "post";

      postDiv.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <small>By ${post.author} • ${post.createdAt.toLocaleString()}</small>
      `;

      userDiv.appendChild(postDiv);
    });

    container.appendChild(userDiv);
  }
}


const container = document.getElementById("blog-container");

const user1 = new BlogUser("jdoe", "John Doe");
const user2 = new BlogUser("asmith", "Alice Smith");

user1.createPost("My First Post", "This is my first blog post!");
user1.createPost("Learning JavaScript", "OOP makes JavaScript powerful.");
user1.editPost(0, "Updated First Post", "I updated my first blog post!");

user2.createPost("Hello World", "Welcome to my blog.");
user2.createPost("Web Development", "I enjoy building websites.");
user2.deleteLastPost();

user1.renderPosts(container);
user2.renderPosts(container);
