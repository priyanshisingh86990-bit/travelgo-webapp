const Listing=require("../models/listing");
const ExpressError=require("../utils/ExpressError.js");
const mbxGeocoding=require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient=mbxGeocoding({accessToken:mapToken});


module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs");
}

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;

    console.log("🔥 Edit route hit with id:", id);

    const exists = await Listing.exists({ _id: id });
    console.log("Listing exists?", exists);

    const setListing = await Listing.findById(id);
    if (!setListing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { Listing: setListing });
};


module.exports.index=async(req,res)=>{
    const allListings= await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}


module.exports.createListing=async (req, res,next) => {
    let response= await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit:1,
    })
    .send();

    let url=req.file.path;
    let filename=req.file.filename;
    const newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    newListing.geometry=response.body.features[0].geometry;
    let savedListing=await newListing.save();
    console.log(savedListing);
    await newListing.save();
    req.flash("success","New listing created!");
    res.redirect("/listings");
}


module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const setListing= await Listing.findById(id).populate({path:"reviews", populate:{path:"author"},}).populate("owner");
    if(!setListing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{Listing:setListing});
}

module.exports.updateListing = async (req, res) => {
    if(!req.body.listing){
        throw new ExpressError(400, "Send valid data for listing");
    }

    if(req.body.listing.price){
        req.body.listing.price = Number(req.body.listing.price);
    }

    let { id } = req.params;
    let listing = await Listing.findById(id);

    // Update normal fields
    await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { runValidators: true });

    // 👇 Update image if a new file is uploaded
    if(req.file){
        listing.image.url = req.file.path;
        listing.image.filename = req.file.filename;
        await listing.save();
    }

    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`);
}

// module.exports.updateListing = async (req, res) => {
//     if(!req.body.listing){
//         throw new ExpressError(400, "Send valid data for listing");
//     }

//     // Ensure price is number
//     if(req.body.listing.price){
//         req.body.listing.price = Number(req.body.listing.price);
//     }

//     let { id } = req.params;
//     let listing = await Listing.findById(id);
//     await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { runValidators: true });
//     req.flash("success","Listing Updated!");
//     res.redirect(`/listings/${id}`);
// }


module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    req.flash("success","listing deleted!");
    console.log(deletedListing);
    res.redirect("/listings");
}