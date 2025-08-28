using Microsoft.Reporting.WebForms;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject.FairShopManagement.SalaryDeduction
{
    public partial class MonthlyDeduction : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                int payrollId = 0;
                int year = 0;
                int month = 0;
                int isSalary = 0;
                string memberShipNo = string.Empty;
                string enddate = string.Empty;
                string endtime = string.Empty; 
                string empCategory = string.Empty;
                string empType  = string.Empty;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    payrollId = Request.QueryString["payrollid"] == null ? payrollId : Convert.ToInt32(Request.QueryString["payrollid"]);
                    year = Request.QueryString["year"] == null ? year : Convert.ToInt32(Request.QueryString["year"]);
                    month = Request.QueryString["month"] == null ? month : Convert.ToInt32(Request.QueryString["month"]);
                    isSalary = Request.QueryString["issalary"] == null ? isSalary : Convert.ToInt32(Request.QueryString["issalary"]);
                    memberShipNo = Request.QueryString["membershipno"] == null ? memberShipNo : Request.QueryString["membershipno"];
                    enddate = Request.QueryString["enddate"] == null ? enddate : Request.QueryString["enddate"];
                    endtime = Request.QueryString["endtime"] == null ? endtime : Request.QueryString["endtime"];
                    empCategory = Request.QueryString["empcategory"] == null ? empCategory : Request.QueryString["empcategory"];
                    empType = Request.QueryString["emptype"]?.ToString() ?? "0";  

                    generateReport(payrollId, year, month, memberShipNo, isSalary, enddate, endtime, empCategory, empType); 

                }


            }

        }
        protected void generateReport(int payrollId, int year, int month, string memberShipNo, int isSalary, string enddate, string endtime, string empCategory, string empType) 
        {
            DataTable dt = GetSPResult(payrollId, year, month, memberShipNo,isSalary, enddate, endtime, empCategory, empType);
            ReportDataSource rd = new ReportDataSource("SalaryDeductionListDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.EnableHyperlinks = true;
            ReportViewer1.HyperlinkTarget = "_blank"; 
            //var dkjadk = rd.Value;
            ReportViewer1.LocalReport.DisplayName = "Monthly_Deduction_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(int payrollId, int year, int month, string memberShipNo,int isSalary, string enddate, string endtime, string empCategory, string empType )
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Salary_Deduction_Select", conn);
                cmd.Parameters.AddWithValue("@PayrollId", payrollId);
                cmd.Parameters.AddWithValue("@Year", year);
                cmd.Parameters.AddWithValue("@Month", month);
                cmd.Parameters.AddWithValue("@IsSalary", isSalary);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                cmd.Parameters.AddWithValue("@enddate", enddate);
                cmd.Parameters.AddWithValue("@endtime", endtime);
                cmd.Parameters.AddWithValue("@empcategory", empCategory);
                cmd.Parameters.AddWithValue("@empType", empType); 
                cmd.CommandType = CommandType.StoredProcedure;

                conn.Open();

                using (SqlDataAdapter adapter = new SqlDataAdapter(cmd))
                {
                    adapter.Fill(ResultsTable);
                } 
            }

            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
    }
}