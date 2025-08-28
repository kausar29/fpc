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

namespace ReportProject.FairShopManagement.MonthlyBill 
{
    public partial class MonthlyBill : System.Web.UI.Page 
    {
        protected void Page_Load(object sender, EventArgs e) 
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                string storeId = "0"; 
                string fromDate = string.Empty;
                string toDate = string.Empty;
                string memberShipNo = "0";
                // int orderType = 0;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
              
                    memberShipNo = Request.QueryString["membershipid"].ToString();
                    fromDate = Request.QueryString["fromDate"].ToString();
                    toDate = Request.QueryString["todate"].ToString();
                    storeId = Request.QueryString["storeid"].ToString();  

                    generateReport(fromDate, toDate, storeId, memberShipNo); 
                }
            }
        }
        protected void generateReport(string fromMonth, string toMonth, string storeId, string memberShipNo)
        {
            DataTable dt = GetSPResult( fromMonth,  toMonth,  storeId,  memberShipNo);
            ReportDataSource rd = new ReportDataSource("BillGenerateDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Monthly_Bill_Report_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(string fromMonth, string toMonth, string storeId, string memberShipNo)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_TRN_Bill_Generate_Select", conn);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@Fromdate", fromMonth);
                cmd.Parameters.AddWithValue("@Todate", toMonth);
                cmd.Parameters.AddWithValue("@MemberId", memberShipNo);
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