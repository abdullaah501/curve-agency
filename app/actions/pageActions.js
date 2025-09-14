"use server";
import connectToDatabase from "../libs/connectToDb";
import { Page } from "../models/Page";

export async function savePageGallery(gallery) {
  
    await connectToDatabase();

    try {
        const res = await Page.updateOne({ }, { gallery });
        if (res) {
            return {
                success: true,
                message: "image uploaded successfully",
            };
        }else{
            return {
                success: false,
                message: res.message || "image upload failed",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "image upload failed",
        };
    }

  }
  
  export async function addOpinion(data) {
    await connectToDatabase();

    try {
        const res = await Page.updateOne(
            {}, 
            { $push: { opinions: data } },
            { upsert: true }
        );

        if (res.modifiedCount > 0 || res.upsertedCount > 0) {
            return {
                success: true,
                message: "Opinion added successfully",
            };
        } else {
            return {
                success: false,
                message: "No changes were made",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to add opinion",
        };
    }
}

export async function getOpinion() {
    await connectToDatabase();    

    try {
        const res = await Page.findOne({}, { opinions: { $slice: -10 } }).lean();
        
        if (res) {
            return {
                success: true,
                data: res.opinions.reverse(),
            };
        } else {
            return {
                success: false,
                message: "No data found",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to get opinions",
        };
    }
}

export async function removeOpinion (opinionId) {
    await connectToDatabase();

    try {
        const res = await Page.updateOne(
            {},
            { $pull: { opinions: { id: opinionId } } },
            { upsert: true }
        );

        if (res.modifiedCount > 0 || res.upsertedCount > 0) {
            return {
                success: true,
                message: "Opinion removed successfully",
            };
        } else {
            return {
                success: false,
                message: "No changes were made",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to remove opinion",
        };
    }
};


// client logos

export async function addClientLogo(data) {
    await connectToDatabase();

    try {
        const res = await Page.updateOne(
            {},
            { $push: { logosClients: { $each: data } } },
            { upsert: true }
          );
          
        if (res.modifiedCount > 0 || res.upsertedCount > 0) {
            return {
                success: true,
                message: "Logo added successfully",
            };
        } else {
            return {
                success: false,
                message: "No changes were made",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to add logo",
        };
    }
}

export async function getClientLogo() {
    await connectToDatabase();    

    try {
        const res = await Page.findOne({}, "logosClients").lean();
        
        if (res) {
            return {
                success: true,
                data: res.logosClients.reverse(),
            };
        } else {
            return {
                success: false,
                message: "No data found",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to get logos",
        };
    }
}

export async function removeClientLogo (id) {
    await connectToDatabase();

    try {
        const res = await Page.updateOne(
            {},
            { $pull: { logosClients: { key: id } } },
            { upsert: true }
        );

        if (res.modifiedCount > 0 || res.upsertedCount > 0) {
            return {
                success: true,
                message: "Logo removed successfully",
            };
        } else {
            return {
                success: false,
                message: "No changes were made",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to remove Logo",
        };
    }
};

// hero backgrounds

export async function updateHeroBackground(data) {  
    await connectToDatabase();

    try {
        const res = await Page.updateOne({ }, { heroSection: data });
        if (res) {
            return {
                success: true,
                message: "image uploaded successfully",
            };
        }else{
            return {
                success: false,
                message: res.message || "image upload failed",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to upload image",
        };
    }
}

export async function getHeroBackground() {
    await connectToDatabase();

    try {
        const res = await Page.findOne({}, "heroSection").lean();
        
        if (res) {
            return {
                success: true,
                data: res.heroSection,
            };
        } else {
            return {
                success: false,
                message: "No data found",
            };
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Failed to get backgrounds",
        };
    }
}