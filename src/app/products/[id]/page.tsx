"use client";

import { FadeInSection } from "@/components/Animation/FadeInSection";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { getProductById } from "@/lib/products";
import { animated, useSpring } from "@react-spring/web";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Product Not Found
          </h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary/70 hover:text-primary transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingShapes />

      {/* Header */}
      <div className="relative z-10 pt-6 px-4 sm:pt-12">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary/70 hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 px-4 pb-12">
        <div className="max-w-5xl mx-auto">
          <FadeInSection direction="up" delay={100}>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-linear-to-r from-blue-500/10 to-purple-500/10 border border-primary/20 text-primary/80">
                {product.CATEGORY}
              </span>
            </div>
          </FadeInSection>

          <FadeInSection direction="up" delay={200}>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6 bg-linear-to-r from-primary via-blue-400 to-purple-400 bg-clip-text">
              {product.TITLE}
            </h1>
          </FadeInSection>

          <FadeInSection direction="up" delay={300}>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {product.LONG_DESCRIPTION}
            </p>
          </FadeInSection>

          {/* Links */}
          <FadeInSection direction="up" delay={400}>
            <div className="flex flex-wrap gap-4 mt-8">
              {product.DEMO && (
                <a
                  href={product.DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-linear-to-r from-blue-500/10 to-purple-600/10 hover:from-blue-500/20 hover:to-purple-600/20 px-6 py-3 border border-primary/20 hover:border-primary/40 rounded-lg transition-all duration-300 hover:scale-105 group"
                >
                  <ExternalLink
                    size={18}
                    className="text-blue-400 group-hover:text-blue-300"
                  />
                  <span className="font-medium text-primary">Live Demo</span>
                  <ArrowUpRight size={16} className="text-primary/60" />
                </a>
              )}
              {product.GITHUB && (
                <a
                  href={product.GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-linear-to-r from-purple-500/10 to-pink-600/10 hover:from-purple-500/20 hover:to-pink-600/20 px-6 py-3 border border-primary/20 hover:border-primary/40 rounded-lg transition-all duration-300 hover:scale-105 group"
                >
                  <Github
                    size={18}
                    className="text-purple-400 group-hover:text-purple-300"
                  />
                  <span className="font-medium text-primary">
                    {product.GITHUB.includes("youtube.com") ||
                    product.GITHUB.includes("youtu.be")
                      ? "Watch Video"
                      : "View Source"}
                  </span>
                  <ArrowUpRight size={16} className="text-primary/60" />
                </a>
              )}
            </div>
          </FadeInSection>
        </div>
      </div>

      {/* Image Section */}
      <FadeInSection direction="up" delay={500}>
        <div className="relative w-full max-w-5xl mx-auto px-4 pb-12">
          <div className="relative aspect-video rounded-xl overflow-hidden border border-primary/10 bg-linear-to-br from-muted/30 to-background backdrop-blur-sm shadow-lg">
            <Image
              src={product.IMAGE}
              alt={product.TITLE}
              fill
              quality={90}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </FadeInSection>

      {/* Features Section */}
      <div className="relative z-10 px-4 pb-12">
        <div className="max-w-5xl mx-auto">
          <FadeInSection direction="up" delay={600}>
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Key Features
            </h2>
          </FadeInSection>

          <FadeInSection direction="up" delay={700}>
            <ul className="grid sm:grid-cols-2 gap-4">
              {product.FEATURES.map((feature, idx) => (
                <FeatureCard
                  key={idx}
                  feature={feature}
                  delay={800 + idx * 100}
                />
              ))}
            </ul>
          </FadeInSection>
        </div>
      </div>

      {/* Technologies Section */}
      <div className="relative z-10 px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <FadeInSection direction="up" delay={1200}>
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Technologies Used
            </h2>
          </FadeInSection>

          <FadeInSection direction="up" delay={1300}>
            <div className="flex flex-wrap gap-3">
              {product.TECHNOLOGIES.map((tech, idx) => (
                <TechBadge key={idx} tech={tech} delay={1400 + idx * 50} />
              ))}
            </div>
          </FadeInSection>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ feature, delay }: { feature: string; delay: number }) {
  const [{ scale, boxShadow }, api] = useSpring(() => ({
    scale: 1,
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
    config: { mass: 1, tension: 170, friction: 26 },
  }));

  const handleMouseMove = () => {
    api.start({
      scale: 1.02,
      boxShadow: "0px 8px 30px rgba(59, 130, 246, 0.15)",
    });
  };

  const handleMouseLeave = () => {
    api.start({
      scale: 1,
      boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
    });
  };

  return (
    <animated.li
      style={{ scale, boxShadow }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="p-4 rounded-lg border border-primary/10 bg-linear-to-br from-muted/30 to-background backdrop-blur-sm"
    >
      <span className="text-muted-foreground text-sm leading-relaxed">
        {feature}
      </span>
    </animated.li>
  );
}

function TechBadge({ tech, delay }: { tech: string; delay: number }) {
  return (
    <FadeInSection direction="up" delay={delay}>
      <span className="px-4 py-2 rounded-full text-sm font-medium bg-linear-to-r from-blue-500/10 to-purple-500/10 border border-primary/20 text-primary/80 hover:border-primary/40 hover:scale-105 transition-all duration-300">
        {tech}
      </span>
    </FadeInSection>
  );
}
