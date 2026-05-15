import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import { 
  Admin, Hero, About, Skill, Tool, Project, Experience, Message, SEO 
} from "./server/models.ts";
import { authMiddleware } from "./server/middleware.ts";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Project Image Upload Configuration
const projectStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'public/uploads/projects/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const projectUpload = multer({ 
  storage: projectStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only jpg, png, and webp images are allowed'));
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // MongoDB Setup
  const MONGODB_URI = process.env.MONGODB_URI;
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("Connected to MongoDB");
      
      // Create default admin if none exists
      const adminCount = await Admin.countDocuments();
      if (adminCount === 0) {
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
        await Admin.create({
          email: process.env.ADMIN_EMAIL || "admin@example.com",
          password: hashedPassword
        });
        console.log("Default admin created");
      }

      // Seed Hero if empty
      if (await Hero.countDocuments() === 0) {
        await Hero.create({
          mainGreeting: "Hello, I'm",
          name: "Joy Saha",
          mainTitlePrefix: "Looking For a",
          secondTitleLine: "Figma Designer &",
          subtitle: "I specialize in crafting premium digital experiences through minimalist design, strategic UX, and high-quality motion.",
          rotatingTitles: ["Video Editor", "AI Website Designer"],
          profileImage: "https://scontent.fdac177-1.fna.fbcdn.net/v/t39.30808-6/493945176_4133284290326845_1735825811233782969_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeGuq67D5Povh_c4HcwFmeE6riR3W4NGsyauJHdbg0azJuylYZUesg5zVjlh4nRKztPhOUnBr-aR_fNctBeqIjzD&_nc_ohc=__KBz6ysqL0Q7kNvwGWUdnJ&_nc_oc=AdqzeL8-ddqSq8InKxT324Y01oCrewWQ5pgitnYh4tlWjaYs5fmw8T8Pr4J4vhUynn0&_nc_zt=23&_nc_ht=scontent.fdac177-1.fna&_nc_gid=A8zM3nF4PftpenfLT_Kncg&_nc_ss=7b2a8&oh=00_Af54A9pz16cA5t35dpelX3OzCEXjU6aZq_UPgpQlv1uA3A&oe=6A092836",
          resumeUrl: "#",
          isAvailable: true
        });
      }

      // Seed About if empty
      if (await About.countDocuments() === 0) {
        await About.create({
          description: "Hello, I'm Joy Saha, a multidisciplinary UI/UX Designer based in Asia. My journey began with a curiosity for how people interact with technology, which evolved into a passion for creating meaningful digital solutions.",
          experienceYears: 4,
          projectsCompleted: 50,
        });
      }

      // Seed Skills if empty
      if (await Skill.countDocuments() === 0) {
        await Skill.create([
          { name: "User Interface Design", description: "Creating visually stunning interfaces.", isActive: true },
          { name: "UX Research", description: "Deep diving into user behavior.", isActive: true }
        ]);
      }

      // Seed Projects if empty
      if (await Project.countDocuments() === 0) {
        await Project.create([
          {
            title: "Web Design Agency",
            category: "Web Design",
            description: "“Web Design Agency” appears at the top in a clean minimalist font, with “Agency” highlighted in bright blue.",
            shortDescription: "A clean minimalist web design agency landing page concept with bright blue accents.",
            image: "https://cdn.dribbble.com/userupload/43876813/file/original-e89c7e7283ce70950b790652f817cb04.jpg?resize=1024x768&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/43876813/file/original-e89c7e7283ce70950b790652f817cb04.jpg?resize=1024x768&vertical=center",
            designLink: "https://www.figma.com/design/nfTyD3vV9yURYRzOCN5Nil/Web-design-Agency?node-id=0-1&t=XisELUBH8K7AEiwJ-1",
            featured: true,
            isFeatured: true,
            order: 0,
            createdAt: new Date()
          },
          {
            title: "IT Partner Website",
            category: "Web Design",
            description: "A clean and professional promotional mockup for an IT Partner website, featuring responsive web design across desktop and mobile devices.",
            shortDescription: "A professional promotional mockup for an IT Partner website.",
            image: "https://cdn.dribbble.com/userupload/46894535/file/0a1b00ad300fb406470e9dca43604363.jpg?resize=1024x737&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/46894535/file/0a1b00ad300fb406470e9dca43604363.jpg?resize=1024x737&vertical=center",
            designLink: "https://www.figma.com/design/grn3rvVP9NYnxe6Cn4pvMl/IT-Partner-Website?node-id=0-1&t=ekIebIou4easuShU-1",
            featured: true,
            isFeatured: true,
            order: 1,
            createdAt: new Date()
          },
          {
            title: "Gold Electrical Services",
            category: "Web Design",
            description: "A modern website concept for a Sydney-based electrical services company focused on trust, clarity, and fast decision-making.",
            shortDescription: "A modern website concept for a Sydney-based electrical services company.",
            image: "https://cdn.dribbble.com/userupload/46820446/file/c17215c62ea17d2b00609e31324442a2.jpg?resize=1024x737&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/46820446/file/c17215c62ea17d2b00609e31324442a2.jpg?resize=1024x737&vertical=center",
            designLink: "https://receptive-darling-976041.framer.app/",
            featured: true,
            isFeatured: true,
            order: 2,
            createdAt: new Date()
          },
          {
            title: "Modern healthcare website",
            category: "Web Design",
            description: "Modern healthcare landing page concept designed with a clean and calming user experience in mind.",
            shortDescription: "A modern healthcare landing page concept.",
            image: "https://cdn.dribbble.com/userupload/47714636/file/f6dc22939911c7e6ab4a0143d38a9219.png?resize=1024x768&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/47714636/file/f6dc22939911c7e6ab4a0143d38a9219.png?resize=1024x768&vertical=center",
            designLink: "https://peaceful-portal-pace.lovable.app/",
            featured: true,
            isFeatured: true,
            order: 3,
            createdAt: new Date()
          },
          {
            title: "Apaleco Website",
            category: "Web Design",
            description: "A clean and soft UI/UX concept designed for a senior-care and cognitive-stimulation platform.",
            shortDescription: "A clean and soft UI/UX concept for a senior-care platform.",
            image: "https://cdn.dribbble.com/userupload/45927570/file/e3b1b4951489277bfaac035bcaf9aa4d.jpg?resize=1024x713&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/45927570/file/e3b1b4951489277bfaac035bcaf9aa4d.jpg?resize=1024x713&vertical=center",
            designLink: "https://www.figma.com/design/37XQDhkh7AHa7V077UY2PN/Apaleco-Website-design?node-id=0-1&t=gJqQldP1hPhUUtmK-1",
            featured: true,
            isFeatured: true,
            order: 4,
            createdAt: new Date()
          },
          {
            title: "Restaurant Website",
            category: "Web Design",
            description: "A refined digital experience crafted for a traditional Bavarian restaurant brand. This concept blends heritage-inspired typography, rich emerald tones, and immersive food photography to create an elegant hospitality-focused interface.",
            shortDescription: "A refined digital experience for a traditional Bavarian restaurant brand.",
            image: "https://cdn.dribbble.com/userupload/47726618/file/ff6ac5e318ceac167040c1a629e95a9a.jpg?resize=1024x737&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/47726618/file/ff6ac5e318ceac167040c1a629e95a9a.jpg?resize=1024x737&vertical=center",
            designLink: "https://stirring-empanada-79d627.netlify.app/",
            featured: true,
            isFeatured: true,
            order: 5,
            createdAt: new Date()
          },
          {
            title: "Courier Services Website",
            category: "Web Design",
            description: "A modern and professional web experience designed for a courier and logistics company focused on speed, reliability, and seamless customer interaction. The design combines bold typography, dark premium visuals, and clean layouts to establish trust and efficiency across the platform.",
            shortDescription: "A modern and professional web experience for a courier company.",
            image: "https://cdn.dribbble.com/userupload/43189171/file/original-7464e629c50ea87e5c0a20175e0981d8.jpg?resize=1024x737&vertical=center",
            thumbnail: "https://cdn.dribbble.com/userupload/43189171/file/original-7464e629c50ea87e5c0a20175e0981d8.jpg?resize=1024x737&vertical=center",
            designLink: "https://www.figma.com/design/qEbgHLhifGW6MsTwE4liB0/Courier-Services-Website?node-id=0-1&t=sNnO4kOCkNE5AauD-1",
            featured: true,
            isFeatured: true,
            order: 6,
            createdAt: new Date()
          }
        ]);
      }
    } catch (err) {
      console.error("MongoDB connection error:", err);
    }
  }

  // Auth Routes
  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    try {
      const admin = await Admin.findOne({ email });
      if (!admin) return res.status(400).json({ message: "Invalid credentials" });

      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

      const token = jwt.sign({ id: admin._id }, JWT_SECRET, { expiresIn: "1d" });
      res.json({ token });
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // Message / Contact Route (Updated for production reliability with Resend & SMTP support)
  app.post("/api/contact", async (req: express.Request, res: express.Response) => {
    try {
      const { name, email, subject, message } = req.body;
      
      // Basic Validation
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ success: false, message: "All fields are required." });
      }

      // Email Format Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: "Invalid email format." });
      }

      console.log(`[Contact Form] Submission from ${email} (${name})`);

      // 1. Save to Database
      let dbSaved = false;
      if (mongoose.connection.readyState === 1) {
        try {
          await Message.create({ name, email, subject, message, createdAt: new Date() });
          dbSaved = true;
          console.log("[Contact Form] Message saved to database");
        } catch (dbErr) {
          console.error("[Contact Form] DB Save Error:", dbErr);
        }
      } else {
        console.warn("[Contact Form] Database disconnected, skipping DB save");
      }

      // 2. Send Email Notification
      const EMAIL_USER = process.env.EMAIL_USER;
      const EMAIL_PASS = process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD;
      const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || EMAIL_USER;
      const RESEND_API_KEY = process.env.RESEND_API_KEY;

      let emailSent = false;
      let emailError = "";

      // Try Resend first if available (More reliable)
      if (RESEND_API_KEY) {
        try {
          const { Resend } = await import("resend");
          const resend = new Resend(RESEND_API_KEY);
          
          const result = await resend.emails.send({
            from: 'Portfolio <onboarding@resend.dev>', // Resend requires verified domain or this default for testing
            to: NOTIFY_EMAIL as string,
            subject: `New Portfolio Inquiry: ${subject}`,
            replyTo: email,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
                <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 10px;">New Portfolio Inquiry</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #000; margin-top: 20px;">
                  <p style="margin: 0; font-style: italic;">"${message}"</p>
                </div>
              </div>
            `
          });
          
          if (result.error) {
            throw new Error(result.error.message);
          }
          
          emailSent = true;
          console.log("[Contact Form] Resend email sent successfully");
        } catch (resendErr: any) {
          console.error("[Contact Form] Resend Error:", resendErr);
          emailError = `Resend: ${resendErr.message}`;
        }
      } 
      
      // Fallback to Gmail SMTP if Resend failed or wasn't configured
      if (!emailSent && EMAIL_USER && EMAIL_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true, // use SSL
            auth: {
              user: EMAIL_USER,
              pass: EMAIL_PASS,
            },
          });

          // Verify connection configuration
          await transporter.verify();

          const mailOptions = {
            from: `"Portfolio Contact Form" <${EMAIL_USER}>`,
            to: NOTIFY_EMAIL,
            subject: `New Portfolio Inquiry: ${subject}`,
            replyTo: email,
            text: `You have received a new message from your portfolio contact form.\n\n` +
                  `Name: ${name}\n` +
                  `Email: ${email}\n` +
                  `Subject: ${subject}\n` +
                  `Date: ${new Date().toLocaleString()}\n\n` +
                  `Message:\n${message}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
                <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 10px;">New Portfolio Inquiry</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #000; margin-top: 20px;">
                  <p style="margin: 0; font-style: italic;">"${message}"</p>
                </div>
              </div>
            `
          };

          await transporter.sendMail(mailOptions);
          emailSent = true;
          console.log("[Contact Form] Gmail SMTP email sent successfully");
        } catch (emailErr: any) {
          console.error("[Contact Form] Gmail SMTP Error:", emailErr);
          emailError = emailError ? `${emailError} | SMTP: ${emailErr.message}` : `SMTP: ${emailErr.message}`;
        }
      }

      // Final Response Logic
      if (emailSent) {
        return res.status(200).json({ 
          success: true, 
          message: "Your message has been sent successfully!" 
        });
      } else if (dbSaved) {
        return res.status(200).json({ 
          success: true, 
          message: "Your message was received, but there was a common provider error sending the notification email. I will see your message in my dashboard." 
        });
      } else {
        return res.status(500).json({ 
          success: false, 
          message: `Could not process your message. ${emailError || "Please check server configurations."}`
        });
      }

    } catch (error: any) {
      console.error("[Contact Form] Unexpected Error:", error);
      res.status(500).json({ success: false, message: "An unexpected error occurred." });
    }
  });

  // Admin Protected Routes (Generic CRUD)
  const resourceRoutes = [
    { name: 'hero', model: Hero },
    { name: 'about', model: About },
    { name: 'skills', model: Skill },
    { name: 'tools', model: Tool },
    { name: 'projects', model: Project },
    { name: 'experience', model: Experience },
    { name: 'seo', model: SEO },
    { name: 'messages', model: Message }
  ];

  resourceRoutes.forEach(({ name, model }) => {
    // GET all
    app.get(`/api/${name}`, async (req, res) => {
      try {
        if (mongoose.connection.readyState !== 1) {
          return res.json([]);
        }
        
        let sortOptions: any = { order: 1, createdAt: -1 };
        if (name === 'projects') {
          sortOptions = { featured: -1, order: 1, createdAt: -1 };
        }
        
        const data = await (model as any).find().sort(sortOptions);
        res.json(data);
      } catch (err) {
        console.error(`Error fetching ${name}:`, err);
        res.status(500).json({ message: `Error fetching ${name}` });
      }
    });

    // GET single (for singular resources like hero, about, seo)
    app.get(`/api/${name}/current`, async (req, res) => {
      try {
        if (mongoose.connection.readyState !== 1) {
          return res.json({});
        }
        const data = await (model as any).findOne();
        res.json(data || {});
      } catch (err) {
        console.error(`Error fetching current ${name}:`, err);
        res.status(500).json({ message: `Error fetching ${name}` });
      }
    });

    // POST/PUT (Protected)
    app.post(`/api/${name}`, authMiddleware, async (req, res) => {
      try {
        if (['hero', 'about', 'seo'].includes(name)) {
          // Singleton resources
          let resource = await (model as any).findOne();
          if (resource) {
            Object.assign(resource, req.body);
            await resource.save();
          } else {
            resource = await (model as any).create(req.body);
          }
          return res.json(resource);
        }
        const resource = await (model as any).create(req.body);
        res.json(resource);
      } catch (err) {
        res.status(500).json({ message: `Error saving ${name}` });
      }
    });

    // UPDATE Single (Protected)
    app.put(`/api/${name}/:id`, authMiddleware, async (req, res) => {
      try {
        const resource = await (model as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(resource);
      } catch (err) {
        res.status(500).json({ message: `Error updating ${name}` });
      }
    });

    // DELETE (Protected)
    app.delete(`/api/${name}/:id`, authMiddleware, async (req, res) => {
      try {
        await (model as any).findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted successfully" });
      } catch (err) {
        res.status(500).json({ message: `Error deleting ${name}` });
      }
    });
  });

  // Mark message as read
  app.patch("/api/messages/:id/read", authMiddleware, async (req, res) => {
    try {
      await Message.findByIdAndUpdate(req.params.id, { isRead: true });
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Error updating message" });
    }
  });

  // Specialized Project Creation with Image Upload
  app.post("/api/projects/new", projectUpload.single('image'), async (req, res) => {
    try {
      const { title, description, designLink, featured, category } = req.body;
      
      if (!title) return res.status(400).json({ message: "Title is required" });

      const imageUrl = req.file ? `/uploads/projects/${req.file.filename}` : "";

      const project = await Project.create({
        title,
        description,
        shortDescription: description ? description.substring(0, 100) + "..." : "",
        image: imageUrl,
        thumbnail: imageUrl,
        designLink,
        featured: featured === 'true' || featured === true,
        isFeatured: featured === 'true' || featured === true,
        category,
        createdAt: new Date()
      });

      res.status(201).json(project);
    } catch (err: any) {
      console.error("Project creation error:", err);
      res.status(500).json({ message: err.message || "Error creating project" });
    }
  });

  // File Upload Route
  app.post("/api/upload", authMiddleware, upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    res.json({ url: `/uploads/${req.file.filename}` });
  });

  // Stats for Dashboard
  app.get("/api/admin/stats", authMiddleware, async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.json({ projects: 0, skills: 0, messages: 0, experience: 0, unreadMessages: 0 });
      }
      const stats = {
        projects: await Project.countDocuments(),
        skills: await Skill.countDocuments(),
        messages: await Message.countDocuments(),
        experience: await Experience.countDocuments(),
        unreadMessages: await Message.countDocuments({ isRead: false })
      };
      res.json(stats);
    } catch (err) {
      console.error("Error fetching stats:", err);
      res.status(500).json({ message: "Error fetching stats" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
