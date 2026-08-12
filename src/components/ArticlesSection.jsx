import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { articlesData } from '../data/articles';
import './ArticlesSection.css';

const ArticlesSection = () => {
  return (
    <section className="articles-section" id="articles">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">04. WRITINGS & INSIGHTS</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Articles</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Articles Grid */}
        <div className="articles-grid">
          {articlesData.map((article, idx) => (
            <motion.article
              key={article.id}
              className="article-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Card Thumbnail */}
              <div className="article-thumbnail-box">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="article-thumbnail"
                  loading="lazy"
                />
                <div className="thumbnail-overlay" />
                <span className="article-category-badge">{article.category}</span>
              </div>

              {/* Card Content Body */}
              <div className="article-body">
                {/* Meta Date & Time */}
                <div className="article-meta">
                  <span className="meta-item">
                    <Calendar size={14} />
                    <span>{article.date}</span>
                  </span>
                  <span className="meta-dot">•</span>
                  <span className="meta-item">
                    <Clock size={14} />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                <h3 className="article-title">{article.title}</h3>
                <p className="article-description">{article.description}</p>

                {/* Read Button */}
                <div className="article-footer">
                  <a href={article.readUrl} className="btn-read-article">
                    <span>Read Article</span>
                    <ArrowRight size={16} className="btn-arrow" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
