const router = require('express').Router();
const { body } = require("express-validator");
const multer = require("multer");
const path = require("path");



const { register,verifyMail,verifyMailByAdmin } = require("../login controller/registerController");
const {GetAllDesignations} = require("../controllers/GeneralService");
const {GetAllCountryCode} = require("../controllers/GeneralService");
const  {login}  = require("../login controller/loginController.js");
const {requestForGetPassword,resetPassword,getProfileOverview,editProfile,changePassword} = require('../login controller/profileManagement.js')

const{GetEmailDetails}=require('../login controller/GetEmailDetails.js');
const{GetStateDetails}=require('../login controller/GetEmailDetails.js');
const{getAllCountry}=require('../login controller/GetEmailDetails.js');
const{GetCityDetails}=require('../login controller/GetEmailDetails.js');
const {getAllTimezones, GetEmailProvidersList} = require("../login controller/GetEmailDetails.js");

const {
  CompanyRegistration, GetIndustryTypes, GetEmployeeCount, GetTaxTypes,GetCompanyDetailsById,GetCompanyType,
  GetCompanyDetailsByGroupName
} = require("../login controller/CompanyRegistration.js");
const {
  EditCompanyRegistration,
} = require("../login controller/CompanyRegistration");
const{addSystemConfigaration,getPaymentMode}=require('../controllers/lockupController.js');

const { log } = require("console");
const fs = require('fs');





const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Set the destination folder to the 'upload' folder in the same directory as the controller file
        cb(null, path.join(__dirname, 'upload'));
    },
    filename: (req, file, cb) => {
        // Generate a unique filename
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, uniqueSuffix + ext);
    }
});
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 100000000, // 100MB
        files: 1
    },
    fileFilter: (req, file, cb) => {
        const allowedExtensions = ['.csv', '.xlsx'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedExtensions.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Only CSV and XLSX files are allowed'));
        }
    },
});

router.post("/lockup", addSystemConfigaration);


//done
router.get("/designations", GetAllDesignations);
//done
router.get("/getcountrycode", GetAllCountryCode);

//done
router.get("/getIndutryTypes", GetIndustryTypes);
router.get("/getEmployeeCount", GetEmployeeCount);
router.get("/getCompanyType", GetCompanyType);

router.post("/getTaxTypes", GetTaxTypes);
router.post("/getCompanyById", GetCompanyDetailsById);
router.post("/getCompanyByGroupName", GetCompanyDetailsByGroupName);
//done
router.post(
  "/registerUser",
  [
    body("Name", "The name must be of minimum 3 characters length")
      .notEmpty()
      .escape()
      .trim()
      .isLength({ min: 3 }),

    body("Email", "Invalid email address").notEmpty().escape().trim().isEmail(),

    body("Password", "The Password must be of minimum 4 characters length")
      .notEmpty()
      .trim()
      .isLength({ min: 4 }),
  ],
  register
);


router.post(
  "/login",
  [
    body("Email", "Invalid Email address").notEmpty().escape().trim().isEmail(),
    body("Pas", "The Password must be of minimum 4 characters length")
      .notEmpty()
      .trim()
      .isLength({ min: 4 }),
  ],
  login
);

//done
router.post(
  "/forgot-password",
  [
    body("email", "Invalid email address").notEmpty().escape().trim().isEmail()
  ],
  requestForGetPassword
);

// done
router.post(
  "/reset-password",
  [
    body("code", "Invalid code").notEmpty().escape().trim(),
    body("password", "Provide required fields").notEmpty().escape().trim(),
  ],
  resetPassword
);

//done
router.get('/get-overview',getProfileOverview);


router.post(
  "/edit-profile",
  [
    body("name", "Name is required").notEmpty().escape().trim(),
  ],
  editProfile
);


//already reset password done
router.post(
  "/change-password",
  [
    body("oldPassword", "old password is required").notEmpty().escape().trim(),
    body("newPassword", "new password is required").notEmpty().escape().trim(),
  ],
  changePassword
);


//done
router.get(
  "/user/verify/:userId/:uniqueString",
  verifyMail
);

//done
router.get(
  "/admin/verify/:userId/:uniqueString",
  verifyMailByAdmin
);


const {verifyJwt} = require('../middleware/jwtAuth')

router.get("/getPaymentMode",verifyJwt, getPaymentMode);


const imgStorage = multer.diskStorage({

  destination:function(req,file,callback){

    const userDetails = verifyJwt(req);
    const destinationDir = path.join("./src/uploads/company_logo/", userDetails.user_id.toString());

    if (!fs.existsSync(destinationDir)) {
      fs.mkdirSync(destinationDir, { recursive: true });
    }

    callback(null,"./src/uploads/company_logo/"+userDetails.user_id)
  },

  
  filename:function(req,file,callback){
    const ext = file.originalname.split(".").pop();
    const companyName = req.body.companyName.replace(/\s+/g, '-').toLowerCase();
    const fileName = `${companyName}-${Date.now()}.${ext}`;

    callback(null,fileName);
  }
})

const imguploads = multer({ storage: imgStorage });

router.post(
  "/register-company",
  [
    body("companyName", "Company name required.")
      .notEmpty()
      .escape()
      .trim(),

    body("companyEmail", "Email required.")
      .notEmpty()
      .escape()
      .trim()
      .isEmail(),

      body("portal", "portal required.")
      .notEmpty()
      .escape()
      .trim(),

      body("industryId", "Please select industry.")
      .notEmpty()
      .escape()
      .trim(),

      body("employeeCountId", "Employee count required.")
      .notEmpty()
      .escape()
      .trim(),

      body("countryId", "Country required.")
      .notEmpty()
      .escape()
      .trim(),

      body("stateId", "State required.")
      .notEmpty()
      .escape()
      .trim(),

      body("cityId", "Country required.")
      .notEmpty()
      .escape()
      .trim(),

      body("postalCode", "Zip code required.")
      .notEmpty()
      .escape()
      .trim(),

      body("address", "Address required.")
      .notEmpty()
      .escape()
      .trim(),
  ],
  
  imguploads.array("logo"),
  CompanyRegistration
);

router.post("/GetEmailDetails/UserId", GetEmailDetails);
router.get("/emailProviders/all", GetEmailProvidersList);
router.post("/GetStateDetails", GetStateDetails);
router.post("/GetCityDetails", GetCityDetails);
router.get("/getAllCountry", getAllCountry);
router.get("/timezones", getAllTimezones);

router.post("/edit-company",imguploads.array("logo"), EditCompanyRegistration);


module.exports = router;