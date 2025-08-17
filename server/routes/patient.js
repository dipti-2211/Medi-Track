const express=require("express")
const router=express.Router();
const {handleFetchingPatientDetails,handleFetchingRecords,handleFetchingRecordById,handleFetchingLabReports,handleFetchingLabReportById}=require('../controllers/patient.js')

//<-------------------Patient Routes----------------------->
router.get("/:abhaId",handleFetchingPatientDetails)

//<-----------------Medical Records Routes-------------->
router.route("/:abhaId/records").get(handleFetchingRecords)
router.route("/:adbhId/records/:visitId",handleFetchingRecordById)


//<--------------------Lab Reports Routes--------------------->
router.route("/:abhaId/reports").get(handleFetchingLabReports)
router.route("/:abhaId/reports/:reportId").get(handleFetchingLabReportById)


module.exports=router