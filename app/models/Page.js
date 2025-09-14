import {model, models, Schema} from "mongoose";

// Page Schema
const PageSchema = new Schema({
  opinions: {type: Object, default: []},
  logosClients: {type: Object, default: []},
  heroSection: {type: Object, default: []},
}, {timestamps: true});

export const Page = models?.Page || model('Page', PageSchema);