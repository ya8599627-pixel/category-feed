import { useState } from "react";
import "./App.css";
import { SNS_TABS, INITIAL_FEEDS } from "./dummy_data";

function App() {
  const [selectedCategory, setSelectedCategory] = useState();

  function handleSelect(categoryId) {
    setSelectedCategory(categoryId);
  }

  let feedContent = <p className="empty-message">카테고리를 선택해 주세요.</p>;

  if (selectedCategory) {
    let selectedFeeds = INITIAL_FEEDS;

    if (selectedCategory !== "all") {
      selectedFeeds = INITIAL_FEEDS.filter(function (feed) {
        return feed.category === selectedCategory;
      });
    }

    feedContent = (
      <div className="feed-area">
        <div className="feed-title">
          <div>
            <p>선택된 카테고리</p>
            <h2>
              {
                SNS_TABS.find(function (tab) {
                  return tab.id === selectedCategory;
                }).label
              }
            </h2>
          </div>

          <span>{selectedFeeds.length}개의 게시글</span>
        </div>

        <div className="feed-list">
          {selectedFeeds.map(function (feed) {
            return (
              <article className="feed-card" key={feed.id}>
                <div className="feed-header">
                  <img
                    className="avatar"
                    src={feed.author.avatar}
                    alt={feed.author.username}
                  />

                  <div className="author-info">
                    <strong>{feed.author.username}</strong>
                    <p>{feed.author.bio}</p>
                  </div>

                  <span className="time">{feed.createdAt}</span>
                </div>

                <p className="feed-content">{feed.content}</p>

                <img
                  className="feed-image"
                  src={feed.image}
                  alt="게시글 이미지"
                />

                <div className="feed-actions">
                  <button
                    onClick={function () {
                      alert("좋아요 버튼을 눌렀습니다.");
                    }}
                  >
                    좋아요 {feed.likes}
                  </button>

                  <button
                    onClick={function () {
                      alert("댓글 버튼을 눌렀습니다.");
                    }}
                  >
                    댓글 {feed.comments.length}
                  </button>

                  <button
                    onClick={function () {
                      alert("공유 버튼을 눌렀습니다.");
                    }}
                  >
                    공유
                  </button>
                </div>

                {feed.comments.length > 0 && (
                  <div className="comment-box">
                    <strong>{feed.comments[0].username}</strong>
                    <p>{feed.comments[0].text}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo-box">
          <div className="logo-mark">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <h1>FeedSpace</h1>
        </div>

        <nav className="top-menu">
          <button>홈</button>
          <button>탐색</button>
          <button>알림</button>
        </nav>

        <button className="write-button">글 작성</button>
      </header>

      <main>
        <section className="hero">
          <span className="hero-label">CATEGORY FEED</span>
          <h2>카테고리별 피드</h2>
          <p>
            원하는 카테고리 버튼을 클릭하면 해당 주제의 게시글만 화면에
            표시됩니다.
          </p>
        </section>

        <section className="category-section">
          {SNS_TABS.map(function (tab) {
            return (
              <button
                key={tab.id}
                className={
                  selectedCategory === tab.id
                    ? "category-button active"
                    : "category-button"
                }
                onClick={function () {
                  handleSelect(tab.id);
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </section>

        <section className="content-section">{feedContent}</section>
      </main>
    </div>
  );
}

export default App;
