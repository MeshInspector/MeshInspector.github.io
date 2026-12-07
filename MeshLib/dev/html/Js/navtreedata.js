/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f12cb35fee291c54b6694e6145549a0",
"__all_8d_8mts.html#a2ea078f8b853bee987795235450739ea",
"__all_8d_8mts.html#a404a74bd0ee0244bde1dcd1b42f2a19c",
"__all_8d_8mts.html#a52559b9e925a6bccbebc30da16bb92b1",
"__all_8d_8mts.html#a67de20a1a94294475059e7ffa9d45429",
"__all_8d_8mts.html#a7b0bb3b1936ebcb344caf73d5fb43c03a2b47f7eab9de896f6054c1186f32f179",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22efa0e21a695eb09681881cc31bb221fb174",
"__all_8d_8mts.html#a9e9a138d0c02d1ec4e9d2b8a74c90a62",
"__all_8d_8mts.html#ab0f27a69f0b8e996a72bc43cc628e17eabdfebf53ef4bb49e3de0382f526e8d52",
"__all_8d_8mts.html#ac77bdafb2165fd1edcd30820ecd3ee58",
"__all_8d_8mts.html#ada596398447b4e2c71ce48bf3970729c",
"__all_8d_8mts.html#aec6d596ad992ac3093762fc93f6864cfacf0772d2de2271c6cfd7d543b68a5ca6",
"__all_8d_8mts.html#afc73e3bceb029145ecc6a8bb7e728d89",
"classAABBTreePolyline3.html#a100607ae7dc5c6c74b22c3e425480a93",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a922535d2d898a2f3b428f49ac8422081",
"classAlphaShapeStats.html#a7f37af9505ec2ec76474b34c8df31a22",
"classBSplineSurface.html#a83f6a4238c04c6299dcb85307e7d7415",
"classBitSet.html#a98758317f8ef540e6ab190310df5baff",
"classBox1i64.html#aaf859415fa88963390a900d9a45c1426",
"classBox3i.html#af124fb3f748e05800ef856a8ac613cfe",
"classBuffer__MR__NodeId__MR__NodeId.html#a5ad796382ec435446b26f08b38b633ba",
"classCNCMachineSettings.html#ad2ecb2e1aa19b8d9051e55a9e913616b",
"classChangePointPointSelectionAction.html#aa68604d76d9ca189f562a2afe475c15a",
"classCloseToMeshVolumeParams.html#abf0c89d3dc8f8a0b4cb8dd14d7830ddf",
"classConeObject.html#a9ad9e3755f4d56bc52903da984e866b4",
"classCutMeshResult.html#a7c5f9f8fbd39a93fee329180a5f30180",
"classDecimateSettings.html#acf14619c01638fdbd56fa2e3355b51c1",
"classDistanceMap.html#affc60507e6e62b43905c4b8ecea373a3",
"classEdgeBMap.html#a6f841cd681e48a6b2740e632e2799e0a",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#adfa809056f46c0dfbfc91a767f202a8d",
"classEmbeddedStructureParameters.html#a59f8fe2a1c7300bfeb5822f6ec93b672",
"classFaceDistancesSettings.html#a21cd56cc855f5c00d21c287cedd34f56",
"classFastWindingNumber.html#a62bbcef25ea0fb6adf1b01ac7d6ee356",
"classFeatures_1_1MeasureResult__BasicPart.html#a9b8178bcd3f999658da2c495c8d99c77",
"classFillHoleNicelySettings.html#ab6d11e7923b2f4914ab2789bd37269b5",
"classFixUndercuts_1_1ImproveDirectionParameters.html",
"classGraphEdgeBitSet.html#a34e919703e792038a57f40da38ff87a0",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a58fc0e3fb5902472b75585d976aa899d",
"classImage.html#a99a21bb6e9d384593c173a0fae149ab9",
"classLine2d.html#ac0517a3b050361964ae05d311ca26780",
"classLineSegm3d.html#aa328460827eecfcbe17538ef66ad20a3",
"classMatrix2b.html#aa8a34b6bd47ac9603652a7369df6d011",
"classMatrix4d.html#a24a932dde9750a7391c7fb8ed9a283e0",
"classMergeVolumePartSettings.html#a638c94f8ee88fb9b8527c9da102e8a8f",
"classMeshBuilder_1_1Triangle.html#aa5d28c472112f48ebbb790b0588b0995",
"classMeshLoad_1_1NamedMesh.html#a045691ed4d4e23a80a81f361af65f32e",
"classMeshOrPoints__ProjectionResult.html#a3942d663f23794e88d85ddd367ae4133",
"classMeshTopology.html#a0e0489bee559b6325253b05529edd914",
"classMinMaxArg__float__MR__VertId.html#afdd27cc92c29de30d11d23fb9149b8b4",
"classNesting_1_1Nesting3mfParams.html#a66e158aaf97997a355e678204aec613e",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#ab9f1755cc78ec56c1162313105172c3c",
"classNodeId.html#ab640f3b8efcc5a4ddc28282b86e0eab8",
"classObject.html#a2e7a680ad9541d9bf11f0efbc00cb767",
"classObjectDistanceMap.html#acd81acf4de3bce5f914c0cc69fc20395",
"classObjectLabel.html#a611fc490b3203729dede58e3fdb7c2b3",
"classObjectLinesHolder.html#a47eccdd3b11a3a86fae30752d2f84f8f",
"classObjectMesh.html#ad23893e25c56d2392f4f8032f72798cd",
"classObjectPoints.html#a0496a86492b0a9cd207bb95771b6f963",
"classObjectPointsHolder.html#ad6fca4482ab09e4a701a6deee37c7258",
"classObjectVoxels.html#ade2dec7af246f063a9f8f8b5a894b053",
"classPartialChangeMeshAction.html#aa132aafb05ea042884688d8888bd4ff5",
"classPlaneObject.html#a0266a49ec3404637500f720e93297085",
"classPointCloudPart.html#ab6d8e2b0735a7c0894dec7f1a6262fe4",
"classPointObject.html#adbac2fb65b48f637a36879ef750fbf53",
"classPointsToDistanceVolumeParams.html#a52e83b7b4d0d9e21346fe8d5f0f033f2",
"classPolylineTopology.html#a1b91f6224ae3acb5ea5969b57c86a78a",
"classQuadraticForm2d.html#a0d97684b96ba391c7fd4112fb44a445c",
"classRadiusMeasurementObject.html#afd81a5e7fc9487c769a4969e310882e7",
"classResolveMeshDegenSettings.html#ab3977aad2524f9f656fcc8fef08578fa",
"classSegmPointf.html#a6aad5b2cbe2895bf24d2d0a8dd442b6a",
"classSimpleBinaryVolume.html",
"classSphereObject.html#a2811938660a39d404a221dc1ccb40720",
"classSymMatrix2d.html#aff4607be2b87e458fec68cdb4613fb5b",
"classSymMatrix4d.html#a89a8e6b6fe7d4d6266ff104218b9d340",
"classTexturePerFace.html#a2435ef2dc3a426c47e017dd42595739a",
"classTriTriDistanceParams__double.html#a34487ac9286e257da1e98988b1ccc5b4",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a27d281f3e373b78c004ae0adc5521997",
"classUndirectedEdgeBitSet.html#a22c89fa4182f397f945b4e7757f9f365",
"classUndirectedEdgeSetBitIterator.html#a6839af9422e4a3d02f91c1599f456f94",
"classVector2i64.html#a96d633bbc0f16b21247df96550b65516",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a9a0b18696b4c6981aaafc79713f26f97",
"classVector__MR__Box3f__MR__NodeId.html#a2758691869392a33753a9b772ae67d92",
"classVector__MR__EdgeId__MR__VertId.html#a6c3c3f162cc7b40dd493362f2253f589",
"classVector__MR__GraphVertId__MR__GraphVertId.html#ac1833d52f38dd6b005d6d8a6b6d6fe85",
"classVector__MR__Line3d.html#a17a249f8eb2b298c36baa143caa923cb",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#add37870a03fa55f297130118e0125163",
"classVector__MR__OneMeshIntersection.html#a3b30d8c8bf3c8acd67e468b7b88f4659",
"classVector__MR__RegionId__MR__RegionId.html#a83a179a108652b07a03a73fb5e6eb02f",
"classVector__MR__Vector2d__MR__VertId.html#aae250930ad5ecf526ba2ab3f3c68ed8f",
"classVector__MR__Vector__MR__VarEdgeTri.html#aae9cc98d6e87f779d088a79c7f53b9db",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html#a2d83771886a81c3554091a148fc3851e",
"classVector__char__MR__VertId.html#a74623ae55c1b07b861e01ad5f8dbf401",
"classVector__int__MR__FaceId.html#a7948c27e4e1cf68189bda820d3b0256e",
"classVector__int__MR__VertId.html#a8c22232643170ed31e0f09b9acd411e0",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#ac376b4362417c43d007b9bb264e0ef61",
"classVert2RegionMap.html#aeb251419a24fef19296986bc1eab7da1",
"classVertCoords2.html#aeac8d56194759528fa3a78f55e4f4c94",
"classViewportProperty__MR__Matrix3f.html#a3b2e3d1c5d69cf1f72842244f2ae6cfe",
"classVoxelBitSet.html#a172c3a8431f2f5df55fc44c9128daf6a",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html#af7ce6f80d2424cf80a08b6990f5e444a",
"classWholeEdgeBMap.html",
"classexpected__MR__LoadedObjectT__std__string.html#abbd33535800cc44b4e13b1af0d1f8280",
"classexpected__MR__VdbVolume__std__string.html#ada1d525ff16a9f48efcd86bd17fe4f23",
"classexpected__std__vector__MR__FaceBitSet__std__string.html#aec2a6f1116a2d24d6710623370ad12f1",
"classphmap_1_1phmap__flat__hash__map__MR__GraphEdgeId__MR__GraphEdgeId__phmap__Hash__MR__GraphEd715dd0c07d1a3acb8ee7f038605d70bd.html#a1984f86ef5bdb725d94c26d95de78e1a",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html#a32b4e933bfcd89b4dca35eba31846e93",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#afc259272165d2d85966d1e34970693e1",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_c667e4874bca93445a500a236563f614.html#a0f7c1fa1bf6247e8981655b4b7d3d414",
"classstd__array__MR__PreciseVertCoords2__4.html#a16463885a4d707d463faad4743c4433c",
"classstd__function__MR__Vector2f__from__const__MR__Vector2i__ref.html#adbf130f4f52f313dd92ea67c39fb321a",
"classstd__function__float__from__MR__EdgeId.html#add9765aaeafae2da245df97b951758c8",
"classstd__function__void__from__MR__VertId__const__MR__Vector3f__ref.html#a4971b610bb25153dd7d880c4dd985dd0",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html#ad1c84dd8fa98a39144d608eba27494ec",
"classstd__optional__std__vector__MR__ObjVertId.html#ac72d463d6dc85f4971ac9cbb7db1186d",
"classstd__pair__const__MR__RegionId__MR__RegionId.html#a9ab4c4fe66804289b2a85804f8b0a579",
"classstd__shared__ptr__MR__BasicUiRenderTask.html#a164a06beda5414a0d5c44db298e61070",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#ac1e3672c962fde7ebe278ba870c5b38b",
"classstd__shared__ptr__MR__ChangePolylineAction.html#a5dafebc31096cc96bdc0e6a331641d18",
"classstd__shared__ptr__MR__DistanceMap.html#ad75b33785dd3334cabb749a309c30534",
"classstd__shared__ptr__MR__Object.html#ac6423395c27461ce4818b92b66cb9973",
"classstd__shared__ptr__MR__PartialChangeMeshPointsAction.html#a25e6eea021c15a3f80cf819b31da3907",
"classstd__shared__ptr__const__MR__Mesh.html#a901a2eb20481d9ae8f07860d16c0c808",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#aea65776a54263ab0f7d9bcd525ddf3b9",
"classstd__vector__MR__AffineXf3f.html#a56db862567273bbabee32bd23b096793",
"classstd__vector__MR__Color.html#a3e612eec4cfa2820d1b8906505c4aed7",
"classstd__vector__MR__EdgeSegment.html#a1fefc1012711e3bf945d1da09ff2440f",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a9a20194da086771f7527915b853fa0b6",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#a2089230d762e2c99eec017b2c2aa8916",
"classstd__vector__MR__Image.html#ab05665c8b8e524bf027c3d37a30ca6b1",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#ab577aa0ef67c21cb6805d60ccccc75f7",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a815aa4717a3dd82767b2afd4526f95b4",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#af88ef1362824c2008323f9b95752d740",
"classstd__vector__MR__SkyPatch.html#aa87928d29c7efffba2025f465103f0d6",
"classstd__vector__MR__UnorientedTriangle.html#aa6d05048ee5976e2ce8343d9cd98c83c",
"classstd__vector__MR__Vector3f__MR__Allocator__MR__Vector3f.html",
"classstd__vector__MR__VertId__MR__Allocator__MR__VertId.html",
"classstd__vector__char__MR__Allocator__char.html#a25362142ab0de16c5687cff859ab7494",
"classstd__vector__int__MR__Allocator__int.html#ab50e39a528211c72682e275501c16265",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#a172e21d51b42febc1a98ef0002665e24",
"classstd__vector__std__shared__ptr__MR__ObjectLines.html",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#adbfde78f783d356b6c32d5bec67bbe33",
"classstd__vector__std__vector__MR__Vector3f.html#ac319067e913410cd64bc13e7a9eefa3e",
"globals_func_o.html",
"index_8d_8mts.html#a1e713f7f87cb9c8b7f9e304d3cd3128d",
"index_8d_8mts.html#a4128fd0e4dcbd2c6f1d8a1ba6c65d8e6",
"index_8d_8mts.html#a62b1f55455494508b18ef4ea430393fd",
"index_8d_8mts.html#a86612ad8b18930c1c9f74a5a3bc662b7",
"index_8d_8mts.html#aa81a5168db6fec56e48edac219d3e047",
"index_8d_8mts.html#acff476af3a1608cd5a2e6a6ef7971733",
"index_8d_8mts.html#af53aa46830aaa947231448a52aa5e906",
"namespaceLinesLoad.html#af7073d212e63ea916c8cd9a34ea5dcff",
"namespaceMeshSave.html#a83465e1531223398597a84476ebdd300",
"namespaceVoxelsLoad.html#a852c975c72332cf5ee3cec548f25c216"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';