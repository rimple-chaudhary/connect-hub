import FavoriteIcon from "@mui/icons-material/Favorite";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { format } from "date-fns";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentUserEmail } from "../../redux/slice/AuthSlice";
import { likeToggled, selectFeed } from "../../redux/slice/PostSlice";

export default function Feed() {
  const dispatch = useDispatch();
  const email = useSelector(selectCurrentUserEmail);
  const posts = useSelector(selectFeed);

  if (posts.length === 0) {
    return <p>No posts yet. Publish one, or add friends to see theirs.</p>;
  }

  return posts.map((post) => {
    const isLiked = post.likedBy.includes(email);

    return (
      <Card key={post.id} component="article" className="post">
        <CardHeader
          title={post.title}
          titleTypographyProps={{ component: "h3", variant: "h6" }}
          subheader={`${post.createdBy} · ${format(new Date(post.createdAt), "dd/MM/yyyy hh:mm a")}`}
        />
        {post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((url, index) => (
              <img key={url} src={url} alt={`${post.title}, ${index + 1}`} loading="lazy" />
            ))}
          </div>
        )}
        <CardContent>
          <Typography className="post-description">{post.description}</Typography>
        </CardContent>
        <CardActions disableSpacing>
          <IconButton
            aria-label={isLiked ? "Unlike" : "Like"}
            aria-pressed={isLiked}
            color={isLiked ? "error" : "default"}
            onClick={() => dispatch(likeToggled({ postId: post.id, email }))}
          >
            <FavoriteIcon />
          </IconButton>
          <Typography>
            {post.likedBy.length} {post.likedBy.length === 1 ? "like" : "likes"}
          </Typography>
        </CardActions>
      </Card>
    );
  });
}
