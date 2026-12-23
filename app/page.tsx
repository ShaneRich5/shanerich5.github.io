import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
 const posts = getAllPosts();
 return <main className="collection">
 <div className="eyebrow">A personal collection · Shane Richards</div>
 <section className="collection-hero"><div><h1>Good things.<br/><em>Worth keeping.</em></h1><p>A small corner of the internet for useful tools, curious ideas, and things that invite a closer look.</p><a className="browse" href="#collection">Explore the collection <span>↘</span></a></div><div className="orbit-art" role="img" aria-label="Original abstract orbital study in orange, ink and cream"><div className="orb orb-one"/><div className="orb orb-two"/><div className="orb orb-three"/><span className="art-label">FIELD NOTES / 001<br/>STAY CURIOUS</span><span className="art-cross">+</span></div></section>
 <section id="collection"><div className="collection-heading"><h2>The collection</h2><span>{String(posts.length).padStart(2,"0")} things to explore</span></div><div className="find-grid">{posts.map((post,i)=><Link className="find-card" href={`/posts/${post.slug}/`} key={post.slug}><div className={`card-art art-${i%3}`}><span>{String(i+1).padStart(2,"0")}</span><div className="card-symbol">{["↗","◎","⌘"][i%3]}</div><small>{post.topic}</small></div><div className="card-copy"><h3>{post.title}<span>↗</span></h3><p>{post.description}</p><span className="read-note">OPEN FIELD NOTE</span></div></Link>)}</div></section>
 <section className="collection-end"><span>Always a work in progress.</span><p>The internet is full of interesting things.<br/>This is a place to keep a few of them.</p><a href="https://github.com/ShaneRich5">Find me on GitHub ↗</a></section>
 </main>;
}
