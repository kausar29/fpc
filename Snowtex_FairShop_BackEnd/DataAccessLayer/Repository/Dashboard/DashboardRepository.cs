using BusinessDataModel.Entities.Security;
using DAL.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.Dashboard
{
   public class DashboardRepository : IDashboardRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        public List<menu_submenu_menuactionEntity> DailyBuyerWiseLine()
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Dashbord_Data_Select", "Daily_Buyer_Wise_Line");
        }

        public List<menu_submenu_menuactionEntity> DailyBuyerWiseTgtVSAchive()
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Dashbord_Data_Select", "Daily_Buyer_Wise_Tgt_VS_Achive");
        }
        public List<menu_submenu_menuactionEntity> DailyBuyerWiseEfficiency()
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Dashbord_Data_Select", "Daily_Buyer_Wise_Effi");
        }
        public List<menu_submenu_menuactionEntity> shipmentStatus()
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Dashbord_Data_Select", "Last_Day_shipment_status");
        }
        public List<menu_submenu_menuactionEntity> MonthWiseOrder()
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Dashbord_Data_Select", "Month_Wise_Order");
        }
    }
}
