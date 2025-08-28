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

namespace ReportProject.FairShopManagement.TransactionReport
{
    public partial class StockSummaryReport : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                DateTime fromDate = DateTime.Today;
                DateTime toDate = fromDate;
                int transactionType = 0;
                int storeId = 0;
                int categoryId = 0;
                int subCategoryId = 0;
                int itemId = 0;
                int itemGroupId = 0;
               // string memberShipNo = string.Empty;
               // string invoiceNo = string.Empty;
                int isRealStockType = 2;
               // int orderType = 0;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? fromDate : Convert.ToDateTime(Request.QueryString["fromdate"]);
                    toDate = Request.QueryString["todate"] == null ? toDate : Convert.ToDateTime(Request.QueryString["todate"]);
                  //  memberShipNo = Request.QueryString["membershipno"] == null ? "" : Request.QueryString["membershipno"].ToString();
                    transactionType = Request.QueryString["transactiontype"] == null ? transactionType : Convert.ToInt32(Request.QueryString["transactiontype"].ToString());
                    storeId = Request.QueryString["storeid"] == null ? transactionType : Convert.ToInt32(Request.QueryString["storeid"].ToString());

                    categoryId = Request.QueryString["categoryid"] == null ? categoryId : Convert.ToInt32(Request.QueryString["categoryid"].ToString());
                    subCategoryId = Request.QueryString["subcategoryid"] == null ? subCategoryId : Convert.ToInt32(Request.QueryString["subcategoryid"].ToString());
                    itemId = Request.QueryString["itemid"] == null ? itemId : Convert.ToInt32(Request.QueryString["itemid"].ToString());
                    itemGroupId = Request.QueryString["itemgroupid"] == null ? itemGroupId : Convert.ToInt32(Request.QueryString["itemgroupid"].ToString());
                    //invoiceNo = Request.QueryString["invoiceno"] == null ? "" : Request.QueryString["invoiceno"].ToString();

                    isRealStockType = Request.QueryString["isrealstocktype"] == null ? 0 : Convert.ToInt32(Request.QueryString["isrealstocktype"].ToString());
                    //orderType = Request.QueryString["ordertype"] == null ? 0 : Convert.ToInt32(Request.QueryString["ordertype"].ToString());

                    generateReport(fromDate, toDate, transactionType, storeId, categoryId, subCategoryId, itemId, itemGroupId, isRealStockType);
                }
            }
        }
        protected void generateReport(DateTime fromDate, DateTime toDate, int transactionType,int storeId, int categoryId,
            int subCategoryId, int itemId,int itemGroupId, int isRealStockType)
        {
            DataTable dt = GetSPResult(fromDate, toDate, transactionType, storeId, categoryId, subCategoryId, itemId,itemGroupId,isRealStockType);
            ReportDataSource rd = new ReportDataSource("ItemWiseStockSummaryDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Item_Wise_Stock_Summary_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(DateTime fromDate, DateTime toDate, int transactionType,int storeId, int categoryId,
            int subCategoryId, int itemId, int itemGroupId, int isRealStockType)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Inventory_Stock_Summary_Select", conn);
                cmd.Parameters.AddWithValue("@FromDate", fromDate);
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@TransactionType", transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@ItemGroupId", itemGroupId);
                cmd.Parameters.AddWithValue("@IsRealStockType", isRealStockType);
                cmd.Parameters.AddWithValue("@IsSummaryYesNo", transactionType !=0  ? isRealStockType : 0);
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