"use client";

import { useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

function getViewerKey() {
  const storageKey = "mysoft_article_viewer";
  try {
    let key = window.localStorage.getItem(storageKey);
    if (!key) {
      key = Array.from(window.crypto.getRandomValues(new Uint8Array(24)))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
      window.localStorage.setItem(storageKey, key);
    }
    return key;
  } catch {
    return null;
  }
}

export default function ArticleViewTracker({ articleId }) {
  const recordView = useMutation(api.articles.recordView);

  useEffect(() => {
    const viewerKey = getViewerKey();
    if (!viewerKey) return;
    void recordView({ id: articleId, viewerKey }).catch(() => {});
  }, [articleId, recordView]);

  return null;
}
