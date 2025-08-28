using Microsoft.Ajax.Utilities;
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

namespace ReportProject.FairShopManagement.DailyBill 
{
    public partial class DailyBill : System.Web.UI.Page 
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                string fromDate = "";
                string toDate = "";
                string ledgerId = "0";
                string memberId ="0";
                string storeid ="0";

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? fromDate : Request.QueryString["fromdate"].ToString();
                    toDate = Request.QueryString["todate"] == null ? toDate : Request.QueryString["todate"].ToString();
                    ledgerId = Request.QueryString["ledgerId"] == null ? "0" : Request.QueryString["ledgerId"].ToString();
                    memberId = Request.QueryString["memberId"] == null ? "0" : Request.QueryString["memberId"].ToString();   
                    storeid = Request.QueryString["storeid"] == null ? "0" : Request.QueryString["storeid"].ToString();    
                    generateReport(ledgerId, fromDate, toDate, memberId, storeid);
                }
            }
        }
        protected void generateReport(string LedgerId, string fromDate, string toDate, string MemberId, string storeid)
        {
            DataTable dt = GetSPResult( LedgerId,  fromDate,  toDate,  MemberId, storeid);
            ReportDataSource rd = new ReportDataSource("RPT_FSM_TRN_DailyBill_Select", dt); 
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Daily Bill Report-" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(string LedgerId, string fromDate, string toDate, string MemberId, string storeid) 
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_TRN_DailyBill_Select", conn);
                cmd.Parameters.AddWithValue("@LedgerId", LedgerId);
                cmd.Parameters.AddWithValue("@FromDate", fromDate);
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@MemberId", MemberId);
                cmd.Parameters.AddWithValue("@StoreId", storeid); 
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