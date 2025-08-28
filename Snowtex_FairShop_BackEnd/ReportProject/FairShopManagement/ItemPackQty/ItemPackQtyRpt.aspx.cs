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

namespace ReportProject.FairShopManagement.ItemPackQty 
{
    public partial class ItemPackQtyRpt : System.Web.UI.Page  
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                string fromDate = string.Empty; 
                string toDate = string.Empty; 
                int transactionType = 2; 
                int storeId = 3;
                int orderType = 3;
               
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? fromDate : Request.QueryString["fromdate"];
                    toDate = Request.QueryString["todate"] == null ? toDate : Request.QueryString["todate"];
                    storeId = Request.QueryString["storeid"] == null ? transactionType : Convert.ToInt32(Request.QueryString["storeid"].ToString());
                    orderType = Request.QueryString["ordertype"] == null ? 0 : Convert.ToInt32(Request.QueryString["ordertype"].ToString());

                    generateReport(fromDate, toDate,  storeId,  orderType);
                
            }
        }
        protected void generateReport(string fromDate, string toDate, int storeId, int orderType)
        {
            DataTable dt = GetSPResult(fromDate, toDate,storeId,  orderType);


            ReportDataSource rd = new ReportDataSource("SalesSummaryDataSet", dt);

            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Sales_Summary_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            string reportType = Request.QueryString["name"] ?? "Summary";

            //need here a condition if orderType>=0 then open ItemPackQtyRpt ELSE another CancelOrderProductSummaryRpt.rdlc
            //ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/ItemPackQty/ItemPackQtyRpt.rdlc"); 
            if (orderType >= 0)
            {
                ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/ItemPackQty/ItemPackQtyRpt.rdlc");
            }
            else
            {
                ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/ItemPackQty/CancelOrderProductSummaryRpt.rdlc");
            }
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(string fromDate, string toDate,int storeId, int orderType)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_ItemPackQty_Select", conn);
                cmd.Parameters.AddWithValue("@StartDate", fromDate);
                cmd.Parameters.AddWithValue("@EndDate", toDate);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@OrderType", orderType);
                cmd.CommandType = CommandType.StoredProcedure;
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            //SalesSummaryRpt.rdlc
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