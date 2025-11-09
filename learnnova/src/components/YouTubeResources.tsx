"use client";

import dayjs from "dayjs";
import { FormEvent, useState } from "react";
import styles from "./YouTubeResources.module.css";
import { useAppData } from "@/context/AppDataContext";

export function YouTubeResources() {
  const { youtubeLinks, addYouTubeLink, removeYouTubeLink } = useAppData();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !url.trim()) {
      setError("कृपया शीर्षक आणि लिंक दोन्ही भरा.");
      return;
    }

    const youtubeRegex =
      /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w\-]{11}(&.*)?$/;
    if (!youtubeRegex.test(url.trim())) {
      setError("योग्य YouTube लिंक प्रविष्ट करा.");
      return;
    }

    addYouTubeLink({ title: title.trim(), url: url.trim() });
    setTitle("");
    setUrl("");
    setError(null);
  };

  return (
    <section className={styles.card}>
      <div>
        <h3>आवडते लेक्चर लिंक</h3>
        <p className="muted">
          भविष्यात पाहण्यासाठी महत्त्वाच्या YouTube व्हिडिओ लिंक जतन करा.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            placeholder="लेक्चर शीर्षक"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <input
            className={styles.input}
            placeholder="YouTube लिंक"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </div>
        {error ? <span className="error-text">{error}</span> : null}
        <button type="submit" className={styles.addButton}>
          जतन करा
        </button>
      </form>

      <div className={styles.list}>
        {youtubeLinks.length === 0 ? (
          <p className={styles.empty}>अद्याप कोणतीही लिंक जोडलेली नाही.</p>
        ) : (
          youtubeLinks
            .slice()
            .reverse()
            .map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{item.title}</span>
                  <span className={styles.itemMeta}>
                    {dayjs(item.addedAt).format("DD MMM YYYY, hh:mm A")}
                  </span>
                </div>
                <div className={styles.itemActions}>
                  <a
                    className={styles.linkButton}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    पहा
                  </a>
                  <button
                    className={styles.deleteButton}
                    onClick={() => removeYouTubeLink(item.id)}
                    type="button"
                  >
                    हटवा
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </section>
  );
}

