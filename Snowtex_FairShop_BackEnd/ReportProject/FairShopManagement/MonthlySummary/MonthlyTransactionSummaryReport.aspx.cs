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

namespace ReportProject.FairShopManagement.MonthlySummary
{
    public partial class MonthlyTransactionSummaryReport : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                int transactionType = 0;
                int storeId = 0;
                int year = 0;
                int fromMonth = 0;
                int toMonth = 0;
                int payrollid = 0;
                int memberType = -1;
                string memberShipNo = "";
               // int orderType = 0;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    year = Request.QueryString["year"] == null ? DateTime.Today.Year : Convert.ToInt32(Request.QueryString["year"]);
                    fromMonth = Request.QueryString["frommonth"] == null ? fromMonth : Convert.ToInt32(Request.QueryString["frommonth"]);
                    toMonth = Request.QueryString["tomonth"] == null ? toMonth : Convert.ToInt32(Request.QueryString["tomonth"]);
                    transactionType = Request.QueryString["transactiontype"] == null ? transactionType : Convert.ToInt32(Request.QueryString["transactiontype"].ToString());
                    storeId = Request.QueryString["storeid"] == null ? storeId : Convert.ToInt32(Request.QueryString["storeid"].ToString());
                    payrollid = Request.QueryString["payrollid"] == null ? payrollid : Convert.ToInt32(Request.QueryString["payrollid"].ToString());
                    memberType = Request.QueryString["membertype"] == null ? memberType : Convert.ToInt32(Request.QueryString["membertype"].ToString());
                    memberShipNo = Request.QueryString["membershipno"] == null ? "" : Request.QueryString["membershipno"].ToString();


                    generateReport(year, fromMonth, toMonth, transactionType, storeId, memberShipNo, payrollid,memberType);
                }
            }
        }
        protected void generateReport(int year, int fromMonth, int toMonth, int transactionType, int storeId,string memberShipNo,int payrollid, int memberType)
        {
            DataTable dt = GetSPResult(year, fromMonth, toMonth, transactionType, storeId, memberShipNo, payrollid,memberType);
            ReportDataSource rd = new ReportDataSource("MonthlySummaryDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Monthly_Transaction_Summary_Select_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(int year, int fromMonth, int toMonth, int transactionType, int storeId, string memberShipNo,int payrollid, int memberType)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Monthly_Summary_Select", conn);
                cmd.Parameters.AddWithValue("@PayrollId", payrollid);
                cmd.Parameters.AddWithValue("@Year", year);
                cmd.Parameters.AddWithValue("@FromMonth", fromMonth);
                cmd.Parameters.AddWithValue("@ToMonth", toMonth);
                cmd.Parameters.AddWithValue("@TransactionType", transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberType", memberType);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                cmd.CommandType = CommandType.StoredProcedure;

                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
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