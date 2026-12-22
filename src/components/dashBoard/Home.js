import React from "react";
import FriendRequests from "../friendCard/FriendRequests";
import People from "../friendCard/People";
import CreatePost from "./CreatePost";
import Feed from "./Feed";
import "./Home.scss";

const HomePage = () => (
  <main className="home">
    <div className="home-main">
      <section>
        <h2>Create a post</h2>
        <CreatePost />
      </section>
      <section>
        <h2>Feed</h2>
        <Feed />
      </section>
    </div>
    <aside className="home-side">
      <FriendRequests />
      <People />
    </aside>
  </main>
);

export default HomePage;
