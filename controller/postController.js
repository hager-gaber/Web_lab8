let posts = [];
let postId = 1;
let commentId = 1;

exports.getPosts = (req, res) => {
  res.json(posts);
};

exports.getPostById = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post);
};

exports.createPost = (req, res) => {
  const post = {
    id: postId++,
    content: req.body.content,
    comments: []
  };
  posts.push(post);
  res.json(post);
};

exports.updatePost = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });
  post.content = req.body.content;
  res.json(post);
};

exports.deletePost = (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.json({ message: "Deleted" });
};

exports.getComments = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post.comments);
};

exports.addComment = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });

  const comment = {
    id: commentId++,
    text: req.body.text
  };

  post.comments.push(comment);
  res.json(comment);
};
