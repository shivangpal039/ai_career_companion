import axios from "axios";

export const create_ps = async(req, res) =>{
    try {

        const response = await axios.post(
            "http://127.0.0.1:8001/profile-summary",
            req.body
        )

        return res.status(200).json({
            success : true,
            data : response.data

        });
        
    } catch (error) {
        
        console.error(
            "Career analysis error:",
            error.response?.data || error.message
        );

        return res.status(500)
        .json({
            success:false,
            message: "Not able to generate profile summary"
        })
    }
}