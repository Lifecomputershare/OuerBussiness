import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["admin", "editor"],
      default: "editor",
      index: true,
    },
    lastLoginAt: Date,
  },
  {
    timestamps: true,
  }
);

UserSchema.index({ email: 1 }, { unique: true });

const SectionSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "hero",
        "services",
        "features",
        "portfolio",
        "testimonials",
        "gallery",
        "cta",
      ],
    },
    key: {
      type: String,
      trim: true,
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    settings: {
      type: Schema.Types.Mixed,
      default: {},
    },
    content: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    _id: false,
  }
);

const PageSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    path: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    isHome: {
      type: Boolean,
      default: false,
      index: true,
    },
    sections: [SectionSchema],
    seo: {
      metaTitle: String,
      metaDescription: String,
      ogTitle: String,
      ogDescription: String,
      ogImage: String,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

PageSchema.index({ path: 1 }, { unique: true });

const ThemeSettingsSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: "default",
    },
    colors: {
      primary: { type: String, default: "#0f172a" },
      secondary: { type: String, default: "#0ea5e9" },
      background: { type: String, default: "#ffffff" },
      foreground: { type: String, default: "#0f172a" },
      muted: { type: String, default: "#6b7280" },
    },
    fonts: {
      heading: { type: String, default: "system-ui" },
      body: { type: String, default: "system-ui" },
    },
    layout: {
      mode: {
        type: String,
        enum: ["full-width", "boxed"],
        default: "full-width",
      },
      maxWidth: {
        type: Number,
        default: 1200,
      },
    },
    buttons: {
      radius: { type: String, default: "9999px" },
      size: { type: String, default: "md" },
      variant: { type: String, default: "solid" },
    },
    navbar: {
      variant: { type: String, default: "solid" },
      position: { type: String, default: "static" },
    },
    footer: {
      variant: { type: String, default: "simple" },
    },
    themeMode: {
      type: String,
      enum: ["light", "dark", "system", "custom"],
      default: "light",
    },
  },
  {
    timestamps: true,
  }
);

const ServiceSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    excerpt: {
      type: String,
      trim: true,
    },
    description: String,
    icon: String,
    image: String,
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const PortfolioSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: String,
    description: String,
    thumbnail: String,
    images: [String],
    url: String,
    tags: [String],
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const TestimonialSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    quote: {
      type: String,
      required: true,
    },
    avatar: String,
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const MediaUsageSchema = new Schema(
  {
    model: {
      type: String,
      required: true,
    },
    field: {
      type: String,
      required: true,
    },
    refId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  {
    _id: false,
  }
);

const MediaSchema = new Schema(
  {
    publicId: {
      type: String,
      required: true,
      unique: true,
    },
    url: {
      type: String,
      required: true,
    },
    secureUrl: String,
    resourceType: String,
    type: String,
    format: String,
    bytes: Number,
    width: Number,
    height: Number,
    folder: String,
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    usage: [MediaUsageSchema],
  },
  {
    timestamps: true,
  }
);

MediaSchema.index({ createdAt: -1 });

const ContactMessageSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["new", "read", "archived"],
      default: "new",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

ContactMessageSchema.index({ createdAt: -1 });

export const User =
  mongoose.models.User || mongoose.model("User", UserSchema);

export const ThemeSettings =
  mongoose.models.ThemeSettings ||
  mongoose.model("ThemeSettings", ThemeSettingsSchema);

export const Page =
  mongoose.models.Page || mongoose.model("Page", PageSchema);

export const Service =
  mongoose.models.Service || mongoose.model("Service", ServiceSchema);

export const Portfolio =
  mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);

export const Testimonial =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", TestimonialSchema);

export const Media =
  mongoose.models.Media || mongoose.model("Media", MediaSchema);

export const ContactMessage =
  mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", ContactMessageSchema);

