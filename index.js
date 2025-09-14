console.log("Script loaded");
postBlog = document.getElementById("post");
total = document.getElementById('total')

let editBlogId = null;
const API_URL =
"https://crudcrud.com/api/a1947d426fad4576ae237da7d0d224bd/blog";

function addBlogToDOM(blog) {
  const blogDiv = document.createElement("div");
  blogDiv.classList.add("blog-post");

  const img = document.createElement("img");
  img.src = blog.imageurl;
  img.alt = blog.title;
  img.style.width = "200px";

  const blogTitle = document.createElement("h3");
  blogTitle.textContent = blog.title;

  const blogDescription = document.createElement("p");
  blogDescription.textContent = blog.description;

  const editBtn = document.createElement("button");
  editBtn.textContent = "EditBlog";

  editBtn.addEventListener("click", () => {
    axios
      .get(`${API_URL}/${blog._id}`)
      .then((res) => {
        const blogData = res.data;
        document.getElementById("title").value = blogData.title;
        document.getElementById("imageurl").value = blogData.imageurl;
        document.getElementById("description").value = blogData.description;

        editBlogId = blogData._id;
        document.getElementById("post").textContent = "Update";
      })
      .catch((err) => console.log(err));
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "DeleteBlog";

  deleteBtn.addEventListener("click", () => {
    axios
      .delete(`${API_URL}/${blog._id}`)
      .then(() => {
        total.textContent = parseInt(total.textContent) - 1;
        blogDiv.remove();
      })
      .catch((err) => console.log(err));
  });

  blogDiv.setAttribute("data-id", blog._id);

  blogDiv.appendChild(blogTitle);
  blogDiv.appendChild(img);
  blogDiv.appendChild(blogDescription);
  blogDiv.appendChild(editBtn);
  blogDiv.appendChild(deleteBtn);
  document.getElementById("blogContainer").appendChild(blogDiv);
}
  window.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded and parsed");
    axios.get(API_URL).then((res) => {
      const allBlog = res.data;
      allBlog.forEach((blog) => {
        total.textContent = parseInt(total.textContent) + 1;
        addBlogToDOM(blog);
      });
    });
  });

postBlog.addEventListener("click", () => {
  const imageurl = document.getElementById("imageurl").value;
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const total = document.getElementById("total");

  if (!imageurl || !title || !description) {
    alert("Please fill the fields");
    return;
  }

  const blogData = {
    title,
    imageurl,
    description,
  };

  if (editBlogId) {
    console.log("Updating blog with id:", editBlogId, blogData);
    axios
      .put(`${API_URL}/${editBlogId}`, blogData)
      .then((res) => {
        updateBlogInDOM({ ...blogData, _id: editBlogId });
        clearInput();
        editBlogId = null;
        post.textContent = "POST BLOG";
      })
      .catch((err) => console.log(err));
  } else {
    axios
      .post(API_URL, blogData)
      .then((res) => {
        addBlogToDOM(res.data);
        total.textContent = parseInt(total.textContent) + 1;
        console.log("total", total);
        clearInput();
      })
      .catch((err) => console.log(err));
  }

  function updateBlogInDOM(updateBlog) {
    const blogDiv = document.querySelector(`[data-id="${updateBlog._id}"]`);
    if (blogDiv) {
      blogDiv.querySelector("h3").textContent = updateBlog.title;
      blogDiv.querySelector("img").src = updateBlog.imageurl;
      blogDiv.querySelector("img").alt = updateBlog.title;
      blogDiv.querySelector("p").textContent = updateBlog.description;
    }
  }

  function clearInput() {
    document.getElementById("imageurl").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
  }
});
