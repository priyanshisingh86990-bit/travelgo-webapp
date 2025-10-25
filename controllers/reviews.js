const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
    console.log("Data received for review:", req.body); // debug

    const foundListing = await Listing.findById(req.params.id);
    if (!foundListing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    // Ensure rating is a number
    if(req.body.review.rating){
        req.body.review.rating = Number(req.body.review.rating);
    }

    const newReview = new Review(req.body.review);
    newReview.author=req.user._id;
    console.log(newReview);
    await newReview.save();

    // Push only the ObjectId into Listing
    foundListing.reviews.push(newReview._id);
    await foundListing.save();

    req.flash("success", "New Review created!");
    res.redirect(`/listings/${foundListing._id}`);
};

module.exports.destroyReview = async (req, res) => {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
};

