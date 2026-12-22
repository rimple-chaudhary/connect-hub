import { combineReducers, configureStore } from "@reduxjs/toolkit";
import auth, { selectCurrentUserEmail, signedIn, signedOut, signedUp } from "./slice/AuthSlice";
import friends, {
  acceptFriendRequest,
  rejectFriendRequest,
  selectFriendEmails,
  selectIncomingRequests,
  selectPeople,
  sendFriendRequest,
} from "./slice/FriendSlice";
import posts, { likeToggled, postCreated, selectFeed } from "./slice/PostSlice";

const ANA = "ana@example.com";
const BEN = "ben@example.com";
const CY = "cy@example.com";

let store;
const select = (selector) => selector(store.getState());
const signInAs = (email) => store.dispatch(signedIn(email));
const publish = (createdBy, title) =>
  store.dispatch(postCreated({ title, description: "Text", images: [], createdBy }));
const feedTitles = () => select(selectFeed).map(({ title }) => title);

beforeEach(() => {
  store = configureStore({
    reducer: combineReducers({ AuthSlice: auth, FriendSlice: friends, PostSlice: posts }),
  });
  [ANA, BEN, CY].forEach((email) => store.dispatch(signedUp({ email, salt: "", passwordHash: "" })));
  signInAs(ANA);
});

describe("friends", () => {
  it("makes both people friends once a request is accepted", () => {
    store.dispatch(sendFriendRequest({ from: ANA, to: BEN }));
    expect(select(selectPeople)).toEqual([
      { email: BEN, status: "pending" },
      { email: CY, status: "none" },
    ]);

    signInAs(BEN);
    expect(select(selectIncomingRequests)).toHaveLength(1);
    store.dispatch(acceptFriendRequest({ from: ANA, to: BEN }));
    expect(select(selectFriendEmails)).toEqual([ANA]);
    expect(select(selectIncomingRequests)).toEqual([]);

    signInAs(ANA);
    expect(select(selectFriendEmails)).toEqual([BEN]);
  });

  it("lets a rejected request be sent again", () => {
    store.dispatch(sendFriendRequest({ from: ANA, to: BEN }));
    store.dispatch(rejectFriendRequest({ from: ANA, to: BEN }));
    expect(select(selectPeople)).toContainEqual({ email: BEN, status: "none" });
  });

  it("ignores duplicate, crossed and self requests", () => {
    store.dispatch(sendFriendRequest({ from: ANA, to: BEN }));
    store.dispatch(sendFriendRequest({ from: ANA, to: BEN }));
    store.dispatch(sendFriendRequest({ from: BEN, to: ANA }));
    store.dispatch(sendFriendRequest({ from: ANA, to: ANA }));
    expect(store.getState().FriendSlice.requests).toHaveLength(1);
  });
});

describe("posts", () => {
  it("shows my posts and my friends' posts, newest first", () => {
    publish(ANA, "Mine");
    publish(BEN, "From a friend");
    publish(CY, "From a stranger");
    store.dispatch(sendFriendRequest({ from: BEN, to: ANA }));
    expect(feedTitles()).toEqual(["Mine"]);

    store.dispatch(acceptFriendRequest({ from: BEN, to: ANA }));
    expect(feedTitles()).toEqual(["From a friend", "Mine"]);
  });

  it("keeps a like on its post when newer posts arrive", () => {
    publish(ANA, "First");
    const [{ id }] = select(selectFeed);
    store.dispatch(likeToggled({ postId: id, email: ANA }));
    publish(ANA, "Second");

    const likes = Object.fromEntries(select(selectFeed).map(({ title, likedBy }) => [title, likedBy]));
    expect(likes).toEqual({ First: [ANA], Second: [] });

    store.dispatch(likeToggled({ postId: id, email: ANA }));
    expect(select(selectFeed).every(({ likedBy }) => likedBy.length === 0)).toBe(true);
  });
});

it("signs out", () => {
  store.dispatch(signedOut());
  expect(select(selectCurrentUserEmail)).toBeNull();
});
