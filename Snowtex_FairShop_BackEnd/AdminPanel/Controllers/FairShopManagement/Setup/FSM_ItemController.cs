using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.Setup.Item;
using RepositoryLayer.Repository.FairShopManagement.Setup.ItemGroup;
using SkiaSharp;

namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Item")]
    [ApiController]
    public class FSM_ItemController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_itemsRepository _fsm_item;
        private readonly Ifsm_items_group_Repository _fsm_item_group; 

        private readonly string _imageUploadPath;
        public FSM_ItemController(Ifsm_itemsRepository fsm_item, Ifsm_items_group_Repository fsm_item_group)
        {

          

            _fsm_item = fsm_item;
            _imageUploadPath = Path.Combine(Directory.GetCurrentDirectory(), "uploadFiles/ProductImage");
            _fsm_item_group = fsm_item_group; 
        }
        #endregion

        #region Create/Update
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            if (!string.IsNullOrEmpty(formDataValue.base64imagedata))
            {
                formDataValue.code = formDataValue.code.Replace(" ", string.Empty);
                if (!Directory.Exists(_imageUploadPath))
                {
                    Directory.CreateDirectory(_imageUploadPath);
                }
                var imageBytes = Convert.FromBase64String(formDataValue.base64imagedata);
                var imageName = formDataValue.code + ".JPG";
                var filePath = Path.Combine(_imageUploadPath, imageName);
                if (System.IO.File.Exists(filePath))
                {
                    System.IO.File.Delete(filePath);
                }

                using (var inputStream = new MemoryStream(imageBytes))
                {
                    using (var originalImage = SKBitmap.Decode(inputStream))
                    {
                        int maxWidth = 300;
                        int newWidth;
                        int newHeight;

                        if (originalImage.Width > maxWidth)
                        {
                            newWidth = maxWidth;
                            newHeight = (int)((originalImage.Height / (double)originalImage.Width) * newWidth);
                        }
                        else
                        {
                            newWidth = originalImage.Width;
                            newHeight = originalImage.Height;
                        }
                        using (var resizedImage = new SKBitmap(newWidth, newHeight))
                        {
                            using (var canvas = new SKCanvas(resizedImage))
                            {
                                var destRect = new SKRect(0, 0, newWidth, newHeight);
                                canvas.DrawBitmap(originalImage, destRect);
                            }
                            using (var outputStream = new FileStream(filePath, FileMode.Create, FileAccess.Write))
                            {
                                var image = SKImage.FromBitmap(resizedImage);
                                var data = image.Encode(SKEncodedImageFormat.Jpeg, 100);
                                data.SaveTo(outputStream);
                            }
                        }
                    }
                }
            }
            Input_Output_Vm result = await _fsm_item.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_item.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_item.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_item.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
        #region Get Copy To Inventory

        [Route("GetCopyToInventory/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetCopyToInventory(int id)
        {
            var result = _fsm_item.GetCopyToInventory(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(result);
        }
        #endregion


        #region Item Groupping Date: 15/10/2024
        [Route("SaveItemGroup")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> SaveItemGroup(FSM_BS_Item_Group_Head_Model obj)
        {
            var result = await _fsm_item_group.SaveItemGroup(obj); 
            return Ok(new { res = result });
        }

        [Route("UpdateItemGroup")] 
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> UpdateItemGroup(FSM_BS_Item_Group_Head_Model obj)
        {
            var result = await _fsm_item_group.UpdateItemGroup(obj);
            return Ok(new { res = result });
        }
        [Route("DeleteItemGroup")] 
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> DeleteItemGroup(FSM_BS_Item_Group_Head_Model obj)
        {
            var result = await _fsm_item_group.DeleteItemGroup(obj);
            return Ok(new { res = result });
        }

        [Route("GetProductItem")]
        //[Authorize]
        [HttpGet] 
        public async Task<IActionResult> GetProductItem(int groupId)
        {
            var result = await _fsm_item_group.GetProductItem(groupId); 
            return Ok(new { res = result });
        }
        [Route("GetGroup")]
        //[Authorize]
        [HttpGet]
        public async Task<IActionResult> GetGroup()
        {
            var result = await _fsm_item_group.GetGroup();
            return Ok(new { res = result });
        }
        #endregion 
    }
}
