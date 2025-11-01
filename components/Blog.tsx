
import React from 'react';
import { BLOG_POSTS } from '../constants';
import type { BlogPost } from '../types';

const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => {
    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        alert('This is a demo link to a blog post.');
    };

    return (
        <div className="group rounded-lg overflow-hidden bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-lg border border-gray-200 dark:border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:dark:border-primary/70">
            <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                <a href={post.link} onClick={handleLinkClick} className="font-semibold text-primary hover:underline">
                    Read More &rarr;
                </a>
            </div>
        </div>
    );
};

const Blog: React.FC = () => {
    return (
        <div>
            <div className="max-w-lg mx-auto mb-12">
                <input
                    type="search"
                    placeholder="Search articles..."
                    className="w-full px-4 py-3 rounded-lg bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-lg border border-gray-300 dark:border-primary/20 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {BLOG_POSTS.map((post, index) => (
                    <BlogCard key={index} post={post} />
                ))}
            </div>
        </div>
    );
};

export default Blog;