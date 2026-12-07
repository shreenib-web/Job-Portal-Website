import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Account types match the values used by the existing frontend pages
export const ACCOUNT_TYPES = ['job_seeker', 'employer'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 100 },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // never returned in queries unless explicitly requested
    },
    accountType: {
      type: String,
      required: [true, 'Account type is required'],
      enum: { values: ACCOUNT_TYPES, message: 'Account type must be job_seeker or employer' },
    },
    profile: {
      description: String,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Shape sent to the browser (no password, `id` instead of `_id`)
userSchema.methods.toPublic = function () {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    accountType: this.accountType,
    profile: this.profile || {},
  };
};

export const User = mongoose.model('User', userSchema);
