import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

export const Admin = mongoose.model("Admin", adminSchema);

const heroSchema = new mongoose.Schema({
  name: String,
  mainGreeting: String,
  mainTitlePrefix: String,
  secondTitleLine: String,
  subtitle: String,
  rotatingTitles: [String],
  profileImage: String,
  isAvailable: { type: Boolean, default: true },
  ctaText: String,
  ctaLink: String,
  resumeUrl: String,
}, { timestamps: true });

export const Hero = mongoose.model("Hero", heroSchema);

const aboutSchema = new mongoose.Schema({
  description: String,
  resumeUrl: String,
  profileImage: String,
  buttonText: String,
  buttonLink: String,
  experienceYears: Number,
  projectsCompleted: Number,
}, { timestamps: true });

export const About = mongoose.model("About", aboutSchema);

const skillSchema = new mongoose.Schema({
  name: String,
  description: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Skill = mongoose.model("Skill", skillSchema);

const toolSchema = new mongoose.Schema({
  name: String,
  icon: String,
  category: { type: String, enum: ["Design", "Development", "AI"] },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export const Tool = mongoose.model("Tool", toolSchema);

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  shortDescription: String,
  image: String,
  thumbnail: String,
  designLink: String,
  liveLink: String,
  githubLink: String,
  category: String,
  isFeatured: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export const Project = mongoose.model("Project", projectSchema);

const experienceSchema = new mongoose.Schema({
  period: String,
  title: String,
  organization: String,
  description: String,
  type: { type: String, enum: ["work", "education"] },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export const Experience = mongoose.model("Experience", experienceSchema);

const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

export const Message = mongoose.model("Message", messageSchema);

const seoSchema = new mongoose.Schema({
  title: String,
  metaDescription: String,
  keywords: String,
  ogImage: String,
  favicon: String,
}, { timestamps: true });

export const SEO = mongoose.model("SEO", seoSchema);
