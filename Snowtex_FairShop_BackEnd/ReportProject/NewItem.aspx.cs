using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
namespace ReportProject
{
    public partial class NewItem : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                GlobalToken.GToken = null;
                string Token = string.Empty;
                if (Request.QueryString["SVN"] != null)
                {
                    GlobalToken.GToken = Request.QueryString["SVN"].ToString();
                    HttpContext.Current.Session["token"] = GlobalToken.GToken;
                    if (GlobalToken.GToken != null)
                    {
                        Response.Write("Welcome!!!");
                    }
                    else
                    {
                        Response.Write("You are not permitted to access this software....!!!");
                    }


                }
            }

        }
    }
}