using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using RepositoryLayer.Repository.SEC_SA_Menu;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Security
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Menu")]
    [ApiController]
    public class MenuController : Controller
    {
        #region Constractor

        private readonly Isec_sa_menuRepository _sec_sa_menu;
        public MenuController(Isec_sa_menuRepository sec_sa_menu)
        {
            _sec_sa_menu = sec_sa_menu;
        }
        #endregion

        #region Create/Update
       
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_sa_menuEntity sec_sa_menu)
        {
            string result = _sec_sa_menu.AddUpdate(sec_sa_menu);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
       
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {

            var result = _sec_sa_menu.GetGrid(options, param1);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region GetByID
       
        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {

            var result = _sec_sa_menu.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
       
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_sa_menuEntity sec_sa_menu)
        {

            string result = _sec_sa_menu.Delete(sec_sa_menu);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

       
        [Route("MenuTree/{id}")]
        [HttpPost]
        [Authorize]

        public async Task<IActionResult> MenuTree(string id)
        {

            var result = _sec_sa_menu.MenuTree(id).FirstOrDefault();
            
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }

        [Route("RoutePermission/{id}")]
        [HttpPost]
        [Authorize]

        public async Task<IActionResult> RoutePermission(string id)
         {

            var result = _sec_sa_menu.RoutePermission(id);
            List<routeEntity> dataList =result.Count()>0? result.Select(s => SetStringToModel(s.menujson)).ToList():new List<routeEntity>();
           // string output = JsonConvert.SerializeObject(result);
           //  List<routeEntity> dataList = JsonConvert.DeserializeObject<List<routeEntity>>(result);
           //var jsonResult= Json.
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(dataList);
           // return Ok(new { res = result });
        }
        private routeEntity SetStringToModel(string words)
        {
            var arrVar = words.Split(',');

            return new routeEntity()
            {
                path = SetStringToText(arrVar[0]),
                exact =Convert.ToBoolean( SetStringToText(arrVar[1])),
                name = SetStringToText(arrVar[2]),
                component = SetStringToText(arrVar[3]),
            };
        }
        private string SetStringToText(string text)
        {
            var arrVar = text.Split(':');
            return arrVar.Length > 1 ? arrVar[1].Trim() : "";
        }

        [Route("UpdateMenuUserWise")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> UpdateMenuUserWise([FromBody]List<menu_treeEntity> menutree)
        {
            string result = _sec_sa_menu.UpdateMenuUserWise(menutree);
            //await 
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
    }
}

