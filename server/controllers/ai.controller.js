import axios from "axios";

export const careerAnalysis = async (req, res) => {

    try {

        const response = await axios.post(
            "http://127.0.0.1:8001/career-analysis",
            req.body
        );

        return res.status(200).json({
            success: true,
            data: response.data
        });

    } catch (error) {

        console.error(
            "Career Analysis Error:",
            error.response?.data || error.message
        );

        return res.status(500).json({
            success: false,
            message: "Career analysis failed"
        });
    }
};