import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/", (_req, res) => {
  res.render("home", { active: "home" });
});

router.get("/about", (_req, res) => {
  res.render("about", { active: "about" });
});

router.get("/academy", (_req, res) => {
  res.render("academy", { active: "academy" });
});

router.get("/consultancy", (_req, res) => {
  res.render("consultancy", { active: "consultancy" });
});

router.get("/blog", (_req, res) => {
  res.render("blog", { active: "blog" });
});

router.get("/faq", (_req, res) => {
  res.render("faq", { active: "faq" });
});

router.post("/contact", (req, res) => {
  // TODO: Wire up to email service of choice
  req.log.info({ body: req.body }, "contact form submission");
  res.redirect("/about#contact");
});

router.post("/subscribe", (req, res) => {
  // TODO: Wire up to email automation service (e.g. Mailchimp)
  req.log.info({ body: req.body }, "newsletter subscription");
  res.redirect("/blog");
});

export default router;
